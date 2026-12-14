import { NextRequest, NextResponse } from "next/server";

type TrackType = "views" | "cta_clicks";

interface TrackPayload {
  id?: string;
  slug?: string;
  type?: TrackType;
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    if (!rawBody) {
      return NextResponse.json(
        { error: "Request body kosong." },
        { status: 400 }
      );
    }

    let body: TrackPayload;
    try {
      body = JSON.parse(rawBody) as TrackPayload;
    } catch {
      return NextResponse.json(
        { error: "Format JSON tidak valid." },
        { status: 400 }
      );
    }

    const id = String(body.id || "").trim();
    const slug = String(body.slug || "").trim();
    const type = body.type;

    if (!id && !slug) {
      return NextResponse.json(
        { error: "Parameter id atau slug wajib diisi." },
        { status: 400 }
      );
    }

    if (type !== "views" && type !== "cta_clicks") {
      return NextResponse.json(
        { error: "Parameter type harus 'views' atau 'cta_clicks'." },
        { status: 400 }
      );
    }

    const supabaseUrl =
      process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
      "https://donlwlgxkbwaqwvpizxe.supabase.co";
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
      "sb_publishable_db_kJJKBQAqnKeFgZkOe8Q_PzryHTvf";

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: "Konfigurasi Supabase belum lengkap." },
        { status: 500 }
      );
    }

    const headers: HeadersInit = {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      "Content-Type": "application/json",
    };

    const filterQuery = id
      ? `id=eq.${encodeURIComponent(id)}`
      : `slug=eq.${encodeURIComponent(slug)}`;

    const fetchRes = await fetch(
      `${supabaseUrl}/rest/v1/articles?select=id,views,cta_clicks&${filterQuery}&limit=1`,
      {
        method: "GET",
        headers,
        cache: "no-store",
      }
    );

    if (!fetchRes.ok) {
      const errText = await fetchRes.text();
      return NextResponse.json(
        { error: `Gagal mengambil data artikel: ${errText}` },
        { status: fetchRes.status }
      );
    }

    const rows = (await fetchRes.json()) as Array<{
      id: string;
      views?: number | string | null;
      cta_clicks?: number | string | null;
    }>;

    if (!Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json(
        { error: "Artikel tidak ditemukan." },
        { status: 404 }
      );
    }

    const article = rows[0];
    const currentValue = Number(article[type] ?? 0);
    const nextValue = (Number.isFinite(currentValue) ? currentValue : 0) + 1;

    const patchRes = await fetch(
      `${supabaseUrl}/rest/v1/articles?id=eq.${encodeURIComponent(article.id)}`,
      {
        method: "PATCH",
        headers: {
          ...headers,
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          [type]: nextValue,
        }),
      }
    );

    if (!patchRes.ok) {
      const errText = await patchRes.text();
      return NextResponse.json(
        { error: `Gagal memperbarui ${type}: ${errText}` },
        { status: patchRes.status }
      );
    }

    return NextResponse.json({
      success: true,
      id: article.id,
      type,
      value: nextValue,
    });
  } catch (err) {
    console.error("Wawasan track API error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat mencatat statistik artikel." },
      { status: 500 }
    );
  }
}
