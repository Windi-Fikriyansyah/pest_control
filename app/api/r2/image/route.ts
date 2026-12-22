import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

const DEFAULT_R2_PUBLIC_URL =
  "https://pub-5ae951ad138043c3894d74ed493bfb59.r2.dev";

function sha256Hex(data: string): string {
  return crypto.createHash("sha256").update(data, "utf8").digest("hex");
}

function hmacSha256(key: Buffer | string, data: string): Buffer {
  return crypto.createHmac("sha256", key).update(data, "utf8").digest();
}

function encodeR2Path(key: string): string {
  return key
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

async function fetchFromPrivateR2(key: string): Promise<Response | null> {
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const bucketName = process.env.R2_BUCKET_NAME?.trim();

  if (!accountId || !accessKeyId || !secretAccessKey || !bucketName) {
    return null;
  }

  const host = `${accountId}.r2.cloudflarestorage.com`;
  const canonicalUri = `/${encodeURIComponent(bucketName)}/${encodeR2Path(key)}`;
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const region = "auto";
  const service = "s3";
  const payloadHash = sha256Hex("");

  const canonicalHeaders =
    `host:${host}\n` +
    `x-amz-content-sha256:${payloadHash}\n` +
    `x-amz-date:${amzDate}\n`;
  const signedHeaders = "host;x-amz-content-sha256;x-amz-date";

  const canonicalRequest = [
    "GET",
    canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmacSha256(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, "aws4_request");
  const signature = crypto
    .createHmac("sha256", kSigning)
    .update(stringToSign, "utf8")
    .digest("hex");

  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  return fetch(`https://${host}${canonicalUri}`, {
    method: "GET",
    headers: {
      Host: host,
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: authorization,
    },
    cache: "no-store",
  });
}

export async function GET(req: NextRequest) {
  try {
    const rawKey = req.nextUrl.searchParams.get("key")?.trim() || "";
    const normalizedKey = rawKey.replace(/^\/+/, "");

    if (!normalizedKey || normalizedKey.includes("..")) {
      return NextResponse.json(
        { error: "Parameter key gambar tidak valid." },
        { status: 400 }
      );
    }

    // 1. Jika kredensial S3 R2 tersedia di env, ambil langsung dari bucket R2
    let upstreamRes = await fetchFromPrivateR2(normalizedKey);

    // 2. Fallback ke R2 Public URL (R2_PUBLIC_URL atau bucket r2.dev default)
    if (!upstreamRes || !upstreamRes.ok) {
      const publicBase = (
        process.env.R2_PUBLIC_URL?.trim() ||
        process.env.NEXT_PUBLIC_R2_PUBLIC_URL?.trim() ||
        DEFAULT_R2_PUBLIC_URL
      ).replace(/\/+$/, "");

      const publicUrl = `${publicBase}/${encodeR2Path(normalizedKey)}`;
      const publicRes = await fetch(publicUrl, {
        method: "GET",
        cache: "no-store",
      });

      if (publicRes.ok || !upstreamRes) {
        upstreamRes = publicRes;
      }
    }

    if (!upstreamRes.ok) {
      return NextResponse.json(
        {
          error:
            "Gambar tidak ditemukan di Cloudflare R2. Pastikan R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, atau R2_PUBLIC_URL sudah sesuai.",
        },
        { status: upstreamRes.status }
      );
    }

    const contentType =
      upstreamRes.headers.get("content-type") || "application/octet-stream";
    const buffer = await upstreamRes.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    console.error("R2 image proxy error:", err);
    return NextResponse.json(
      { error: "Gagal memuat gambar dari Cloudflare R2." },
      { status: 500 }
    );
  }
}
