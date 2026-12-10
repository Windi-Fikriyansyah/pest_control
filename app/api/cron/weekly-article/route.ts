import { NextRequest, NextResponse } from "next/server";
import { createUnsubscribeToken } from "@/app/lib/newsletterToken";

interface SupabaseArticleRow {
  id: string;
  title?: string;
  slug?: string;
  category?: string;
  content?: string;
  excerpt?: string;
  description?: string;
  images?: string[] | string;
  keywords?: string[] | string;
  status?: string;
  is_top?: boolean | string;
  sent_in_newsletter_at?: string | null;
  created_at?: string;
}

function buildSlug(row: SupabaseArticleRow): string {
  const rawSlug = String(row.slug || "").trim();
  if (rawSlug) return rawSlug;
  return String(row.title || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractCoverImage(row: SupabaseArticleRow): string {
  if (Array.isArray(row.images) && row.images.length > 0) {
    const first = String(row.images[0] || "").trim();
    if (first.startsWith("http")) return first;
    if (first.startsWith("/")) return `https://vecos.co.id${first}`;
  }
  return "";
}

function extractExcerpt(row: SupabaseArticleRow): string {
  const explicit = String(row.excerpt || row.description || "").trim();
  if (explicit) return explicit;

  const title = String(row.title || "").trim();
  const plain = String(row.content || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const body = plain.startsWith(title) ? plain.slice(title.length).trim() : plain;
  if (!body) {
    return "Simak panduan edukasi terbaru dari tim ahli VECOS untuk melindungi hunian dan bisnis Anda.";
  }
  return body.length > 220 ? `${body.slice(0, 217)}...` : body;
}

function buildWeeklyArticleHtml(params: {
  title: string;
  category: string;
  excerpt: string;
  coverImage: string;
  articleUrl: string;
  unsubscribeUrl: string;
}): string {
  const { title, category, excerpt, coverImage, articleUrl, unsubscribeUrl } =
    params;

  const imageBlock = coverImage
    ? `<tr>
        <td style="padding:0 28px 20px 28px;">
          <a href="${articleUrl}" target="_blank" rel="noopener noreferrer" style="display:block;border-radius:12px;overflow:hidden;">
            <img src="${coverImage}" alt="${title}" style="width:100%;max-height:280px;object-fit:cover;display:block;border:0;" />
          </a>
        </td>
      </tr>`
    : "";

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:'Plus Jakarta Sans',Arial,Helvetica,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f4f4f5;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:580px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e4e7;">
          
          <!-- Header Merah VECOS -->
          <tr>
            <td style="background-color:#C81E27;padding:20px 28px;text-align:left;">
              <span style="font-size:22px;font-weight:900;letter-spacing:1.8px;color:#ffffff;text-transform:uppercase;display:inline-block;">
                VECOS
              </span>
              <span style="display:block;font-size:11px;font-weight:600;color:#fee2e2;letter-spacing:0.6px;margin-top:3px;">
                Wawasan Mingguan &bull; Pengendalian Hama Profesional
              </span>
            </td>
          </tr>

          <!-- Sapaan & Kategori -->
          <tr>
            <td style="padding:26px 28px 14px 28px;">
              <p style="margin:0 0 8px 0;font-size:11px;font-weight:800;color:#C81E27;text-transform:uppercase;letter-spacing:0.7px;">
                Artikel Pilihan Minggu Ini &bull; ${category}
              </p>
              <h1 style="margin:0;font-size:20px;line-height:1.35;font-weight:900;color:#09090b;">
                ${title}
              </h1>
            </td>
          </tr>

          <!-- Cover Gambar Artikel -->
          ${imageBlock}

          <!-- Ringkasan & Tombol Baca -->
          <tr>
            <td style="padding:0 28px 26px 28px;">
              <p style="margin:0 0 20px 0;font-size:14px;line-height:1.65;color:#3f3f46;">
                ${excerpt}
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:22px;">
                <tr>
                  <td align="left">
                    <a href="${articleUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:#C81E27;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:12px 24px;border-radius:10px;">
                      Baca Artikel Selengkapnya &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:13px;line-height:1.6;color:#52525b;border-top:1px solid #f4f4f5;padding-top:16px;">
                Ada pertanyaan mengenai masalah hama di rumah atau tempat usaha Anda? Balas langsung email ini untuk terhubung dengan tim kami di <a href="mailto:info@vecos.co.id" style="color:#C81E27;font-weight:600;text-decoration:none;">info@vecos.co.id</a>.
              </p>
            </td>
          </tr>

          <!-- Footer + Unsubscribe -->
          <tr>
            <td style="background-color:#fafafa;padding:16px 28px;border-top:1px solid #e4e4e7;">
              <p style="margin:0 0 6px 0;font-size:11px;line-height:1.5;color:#71717a;">
                PT Vecos Intitama Mulya &bull; <a href="https://vecos.co.id" style="color:#52525b;text-decoration:none;">vecos.co.id</a>
              </p>
              <p style="margin:0;font-size:11px;line-height:1.5;color:#a1a1aa;">
                Tidak ingin menerima artikel mingguan lagi? <a href="${unsubscribeUrl}" style="color:#71717a;text-decoration:underline;">Berhenti berlangganan</a>.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildWeeklyArticleText(params: {
  title: string;
  excerpt: string;
  articleUrl: string;
  unsubscribeUrl: string;
}): string {
  return [
    "Artikel Pilihan Minggu Ini - VECOS",
    "",
    params.title,
    "",
    params.excerpt,
    "",
    `Baca selengkapnya: ${params.articleUrl}`,
    "",
    "Jika ada pertanyaan atau butuh jadwal survey lokasi, balas email ini untuk terhubung ke info@vecos.co.id.",
    "",
    `Berhenti berlangganan: ${params.unsubscribeUrl}`,
  ].join("\n");
}

export async function GET(req: NextRequest) {
  try {
    // 1. Validasi CRON_SECRET (Vercel Cron otomatis mengirim Authorization: Bearer <CRON_SECRET>)
    const cronSecret = process.env.CRON_SECRET?.trim();
    if (cronSecret) {
      const authHeader = req.headers.get("authorization");
      if (authHeader !== `Bearer ${cronSecret}`) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const brevoApiKey = process.env.BREVO_API_KEY?.trim();
    const supabaseUrl =
      process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
      "https://donlwlgxkbwaqwvpizxe.supabase.co";
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

    if (!brevoApiKey) {
      return NextResponse.json(
        { error: "BREVO_API_KEY belum dikonfigurasi." },
        { status: 500 }
      );
    }

    if (!serviceKey) {
      return NextResponse.json(
        { error: "SUPABASE_SERVICE_ROLE_KEY belum dikonfigurasi." },
        { status: 500 }
      );
    }

    const dbHeaders = {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
    };

    // 2. Ambil artikel published dengan is_top = true dari Supabase
    const articlesRes = await fetch(
      `${supabaseUrl}/rest/v1/articles?select=*&status=eq.published&is_top=eq.true&order=created_at.desc`,
      { headers: dbHeaders, cache: "no-store" }
    );

    if (!articlesRes.ok) {
      const errDetail = await articlesRes.text();
      return NextResponse.json(
        {
          error: `Gagal mengambil artikel top dari Supabase (${articlesRes.status}): ${errDetail}`,
        },
        { status: 500 }
      );
    }

    const topArticles = (await articlesRes.json()) as SupabaseArticleRow[];
    if (!Array.isArray(topArticles) || topArticles.length === 0) {
      return NextResponse.json({
        success: true,
        message: "Tidak ada artikel berstatus published dengan is_top = true.",
        sentCount: 0,
      });
    }

    // Prioritaskan artikel yang belum pernah dikirim (sent_in_newsletter_at == null).
    // Jika semua sudah pernah dikirim, pilih yang paling lama dikirim.
    const unsent = topArticles.find((a) => !a.sent_in_newsletter_at);
    const chosenArticle =
      unsent ||
      [...topArticles].sort(
        (a, b) =>
          new Date(a.sent_in_newsletter_at || 0).getTime() -
          new Date(b.sent_in_newsletter_at || 0).getTime()
      )[0];

    const slug = buildSlug(chosenArticle);
    const title = String(chosenArticle.title || "Artikel Pilihan VECOS").trim();
    const category = String(chosenArticle.category || "Edukasi Hama").trim();
    const excerpt = extractExcerpt(chosenArticle);
    const coverImage = extractCoverImage(chosenArticle);
    const articleUrl = `https://vecos.co.id/wawasan/${slug}`;

    // 3. Ambil semua email unik yang masih berlangganan dari tabel guide_leads
    const leadsRes = await fetch(
      `${supabaseUrl}/rest/v1/guide_leads?select=email,is_subscribed`,
      { headers: dbHeaders, cache: "no-store" }
    );

    if (!leadsRes.ok) {
      const errDetail = await leadsRes.text();
      return NextResponse.json(
        {
          error: `Gagal mengambil daftar email dari tabel guide_leads (${leadsRes.status}): ${errDetail}`,
        },
        { status: 500 }
      );
    }

    const leadsRows = (await leadsRes.json()) as Array<{
      email?: string;
      is_subscribed?: boolean;
    }>;

    const uniqueEmails = Array.from(
      new Set(
        leadsRows
          .filter((r) => r.email && r.is_subscribed !== false)
          .map((r) => String(r.email).trim().toLowerCase())
      )
    );

    if (uniqueEmails.length === 0) {
      return NextResponse.json({
        success: true,
        message: "Belum ada subscriber aktif di tabel guide_leads.",
        sentCount: 0,
      });
    }

    // 4. Kirim email ke setiap subscriber via Brevo
    const senderEmail =
      process.env.BREVO_SENDER_EMAIL?.trim() || "edukasi@vecos.co.id";
    const senderName =
      process.env.BREVO_SENDER_NAME?.trim() || "VECOS Pest Control";
    const replyToEmail =
      process.env.BREVO_REPLY_TO_EMAIL?.trim() || "info@vecos.co.id";

    const brevoHeaders = {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": brevoApiKey,
    };

    let sentCount = 0;
    let failedCount = 0;

    for (const recipientEmail of uniqueEmails) {
      const token = createUnsubscribeToken(recipientEmail);
      const unsubscribeUrl = `https://vecos.co.id/api/unsubscribe?email=${encodeURIComponent(
        recipientEmail
      )}&token=${encodeURIComponent(token)}`;

      const payload = {
        sender: { name: senderName, email: senderEmail },
        replyTo: { email: replyToEmail, name: "VECOS Customer Care" },
        to: [{ email: recipientEmail }],
        subject: `Wawasan Mingguan: ${title}`,
        htmlContent: buildWeeklyArticleHtml({
          title,
          category,
          excerpt,
          coverImage,
          articleUrl,
          unsubscribeUrl,
        }),
        textContent: buildWeeklyArticleText({
          title,
          excerpt,
          articleUrl,
          unsubscribeUrl,
        }),
      };

      try {
        let res = await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: brevoHeaders,
          body: JSON.stringify(payload),
        });

        if (res.status >= 500) {
          await new Promise((r) => setTimeout(r, 800));
          res = await fetch("https://api.brevo.com/v3/smtp/email", {
            method: "POST",
            headers: brevoHeaders,
            body: JSON.stringify(payload),
          });
        }

        if (res.ok) {
          sentCount += 1;
        } else {
          failedCount += 1;
        }
      } catch {
        failedCount += 1;
      }
    }

    // 5. Tandai artikel ini sudah dikirim di newsletter minggu ini
    if (sentCount > 0) {
      await fetch(
        `${supabaseUrl}/rest/v1/articles?id=eq.${encodeURIComponent(chosenArticle.id)}`,
        {
          method: "PATCH",
          headers: { ...dbHeaders, Prefer: "return=minimal" },
          body: JSON.stringify({
            sent_in_newsletter_at: new Date().toISOString(),
          }),
        }
      );
    }

    return NextResponse.json({
      success: true,
      articleTitle: title,
      articleUrl,
      totalRecipients: uniqueEmails.length,
      sentCount,
      failedCount,
    });
  } catch (err) {
    console.error("Weekly article cron error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menjalankan cron mingguan." },
      { status: 500 }
    );
  }
}
