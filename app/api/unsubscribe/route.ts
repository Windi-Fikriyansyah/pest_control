import { NextRequest, NextResponse } from "next/server";
import { verifyUnsubscribeToken } from "@/app/lib/newsletterToken";

function htmlPage(title: string, message: string): NextResponse {
  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} - VECOS</title>
</head>
<body style="margin:0;padding:40px 16px;background-color:#eef1f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">
  <div style="max-width:480px;margin:0 auto;background:#ffffff;border-radius:20px;border:1px solid #e4e4e7;overflow:hidden;box-shadow:0 10px 25px rgba(0,0,0,0.06);">
    <div style="background-color:#C81E27;padding:20px 28px;">
      <span style="font-size:22px;font-weight:900;letter-spacing:2px;color:#ffffff;">VECOS</span>
    </div>
    <div style="padding:28px;">
      <h1 style="margin:0 0 12px 0;font-size:18px;font-weight:800;color:#09090b;">${title}</h1>
      <p style="margin:0 0 22px 0;font-size:14px;line-height:1.6;color:#52525b;">${message}</p>
      <a href="https://vecos.co.id" style="display:inline-block;background-color:#C81E27;color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;padding:11px 22px;border-radius:10px;">
        Kembali ke Beranda VECOS
      </a>
    </div>
  </div>
</body>
</html>`;

  return new NextResponse(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const email = (searchParams.get("email") || "").trim().toLowerCase();
  const token = (searchParams.get("token") || "").trim();

  if (!email || !token || !verifyUnsubscribeToken(email, token)) {
    return htmlPage(
      "Tautan Tidak Valid",
      "Maaf, tautan berhenti berlangganan tidak valid atau sudah kedaluwarsa."
    );
  }

  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    "https://donlwlgxkbwaqwvpizxe.supabase.co";
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!serviceKey) {
    return htmlPage(
      "Konfigurasi Belum Lengkap",
      "Permintaan belum dapat diproses karena SUPABASE_SERVICE_ROLE_KEY belum diatur."
    );
  }

  try {
    await fetch(
      `${supabaseUrl}/rest/v1/guide_leads?email=eq.${encodeURIComponent(email)}`,
      {
        method: "PATCH",
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ is_subscribed: false }),
      }
    );

    return htmlPage(
      "Berhasil Berhenti Berlangganan",
      `Alamat email <strong>${email}</strong> telah dihapus dari daftar pengiriman artikel mingguan VECOS.`
    );
  } catch {
    return htmlPage(
      "Terjadi Kesalahan",
      "Gagal memproses permintaan berhenti berlangganan. Silakan coba beberapa saat lagi."
    );
  }
}
