import { NextRequest, NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildWelcomeEmailHtml(pdfUrl: string): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dokumen Panduan Deteksi Hama - VECOS</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:'Plus Jakarta Sans',Arial,Helvetica,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f4f4f5;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:580px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e4e7;">
          
          <!-- Header Merah Khas VECOS -->
          <tr>
            <td style="background-color:#C81E27;padding:20px 28px;text-align:left;">
              <span style="font-size:22px;font-weight:900;letter-spacing:1.8px;color:#ffffff;text-transform:uppercase;display:inline-block;">
                VECOS
              </span>
              <span style="display:block;font-size:11px;font-weight:600;color:#fee2e2;letter-spacing:0.6px;margin-top:3px;">
                Perlindungan Properti &amp; Pengendalian Hama Profesional
              </span>
            </td>
          </tr>

          <!-- Konten Utama Gaya Transaksional -->
          <tr>
            <td style="padding:28px 28px 22px 28px;">
              <p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;color:#18181b;">
                Halo,
              </p>

              <p style="margin:0 0 16px 0;font-size:14px;line-height:1.65;color:#3f3f46;">
                Terima kasih telah menghubungi <strong>VECOS Pest Control</strong>. Sesuai permintaan Anda melalui website kami, berikut kami kirimkan akses dokumen <strong>Panduan Deteksi Dini Rayap &amp; Hama Tersembunyi</strong> untuk membantu melindungi bangunan serta kenyamanan keluarga Anda.
              </p>

              <!-- Ringkasan Poin -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#fafafa;border-left:3px solid #C81E27;border-radius:6px;margin-bottom:22px;">
                <tr>
                  <td style="padding:14px 16px;">
                    <p style="margin:0 0 8px 0;font-size:13px;font-weight:700;color:#18181b;">
                      Ringkasan isi panduan:
                    </p>
                    <p style="margin:0 0 5px 0;font-size:13px;line-height:1.5;color:#52525b;">
                      &bull; 7 tanda awal serangan rayap di struktur kayu dan dinding bangunan
                    </p>
                    <p style="margin:0 0 5px 0;font-size:13px;line-height:1.5;color:#52525b;">
                      &bull; Titik rawan masuknya tikus, kecoa Jerman, dan nyamuk di area hunian
                    </p>
                    <p style="margin:0;font-size:13px;line-height:1.5;color:#52525b;">
                      &bull; Langkah pencegahan aman untuk keluarga dan hewan peliharaan
                    </p>
                  </td>
                </tr>
              </table>

              <!-- 1 Tombol Utama (Transaksional) -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:22px;">
                <tr>
                  <td align="left">
                    <a href="${pdfUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:#C81E27;color:#ffffff;font-size:14px;font-weight:700;text-decoration:none;padding:12px 24px;border-radius:10px;">
                      Buka Dokumen Panduan (PDF)
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 14px 0;font-size:13px;line-height:1.65;color:#3f3f46;">
                Apabila Anda ingin menjadwalkan inspeksi lokasi atau menanyakan estimasi penanganan hama di properti Anda, silakan langsung <strong>balas (Reply) email ini</strong> agar terhubung dengan tim kami di <a href="mailto:info@vecos.co.id" style="color:#C81E27;font-weight:600;text-decoration:none;">info@vecos.co.id</a>, atau isi jadwal kunjungan melalui halaman <a href="https://vecos.co.id/#form-survey" style="color:#C81E27;font-weight:600;text-decoration:none;">formulir survey VECOS</a>.
              </p>

              <p style="margin:0;font-size:13px;line-height:1.6;color:#3f3f46;">
                Salam hangat,<br />
                <strong>Tim Edukasi &amp; Layanan Klien VECOS</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#fafafa;padding:16px 28px;border-top:1px solid #e4e4e7;">
              <p style="margin:0;font-size:11px;line-height:1.5;color:#71717a;">
                PT Vecos Intitama Mulya &bull; <a href="https://vecos.co.id" style="color:#52525b;text-decoration:none;">https://vecos.co.id</a><br />
                Email ini dikirim karena Anda mengajukan permintaan dokumen panduan melalui website resmi VECOS.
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

function buildWelcomeEmailText(pdfUrl: string): string {
  return [
    "Halo,",
    "",
    "Terima kasih telah menghubungi VECOS Pest Control.",
    "Sesuai permintaan Anda melalui website kami, berikut adalah tautan dokumen Panduan Deteksi Dini Rayap & Hama Tersembunyi:",
    "",
    `Buka Dokumen Panduan (PDF): ${pdfUrl}`,
    "",
    "Ringkasan isi panduan:",
    "- 7 tanda awal serangan rayap di struktur kayu dan dinding bangunan",
    "- Titik rawan masuknya tikus, kecoa Jerman, dan nyamuk di area hunian",
    "- Langkah pencegahan aman untuk keluarga dan hewan peliharaan",
    "",
    "Apabila Anda ingin menjadwalkan inspeksi lokasi atau berkonsultasi mengenai penanganan hama, cukup balas (Reply) email ini untuk terhubung dengan tim kami di info@vecos.co.id, atau kunjungi https://vecos.co.id/#form-survey",
    "",
    "Salam hangat,",
    "Tim Edukasi & Layanan Klien VECOS",
    "PT Vecos Intitama Mulya",
  ].join("\n");
}

function buildSalesNotificationHtml(subscriberEmail: string, waktuWib: string): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Permintaan Panduan Baru - VECOS</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="padding:24px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;background-color:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e4e4e7;">
          <tr>
            <td style="background-color:#C81E27;padding:16px 24px;">
              <span style="font-size:16px;font-weight:800;color:#ffffff;letter-spacing:0.6px;">
                Notifikasi Permintaan Panduan &bull; VECOS
              </span>
            </td>
          </tr>
          <tr>
            <td style="padding:24px;">
              <p style="margin:0 0 14px 0;font-size:14px;color:#3f3f46;line-height:1.5;">
                Ada calon klien baru yang mengajukan permintaan dokumen panduan melalui website utama:
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:16px;">
                <tr>
                  <td style="padding:14px 16px;">
                    <p style="margin:0 0 8px 0;font-size:13px;color:#52525b;">
                      <strong>Email Pengunjung:</strong><br />
                      <a href="mailto:${subscriberEmail}" style="color:#C81E27;font-weight:700;font-size:14px;text-decoration:none;">${subscriberEmail}</a>
                    </p>
                    <p style="margin:0 0 8px 0;font-size:13px;color:#52525b;">
                      <strong>Sumber:</strong> Formulir Panduan (Homepage)
                    </p>
                    <p style="margin:0;font-size:13px;color:#52525b;">
                      <strong>Waktu Masuk:</strong> ${waktuWib} WIB
                    </p>
                  </td>
                </tr>
              </table>
              <p style="margin:0;font-size:12px;color:#71717a;">
                Anda dapat langsung membalas email ini untuk menghubungi calon klien tersebut.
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

function buildSalesNotificationText(subscriberEmail: string, waktuWib: string): string {
  return [
    "Notifikasi Permintaan Panduan - VECOS",
    "",
    `Email Pengunjung: ${subscriberEmail}`,
    "Sumber: Formulir Panduan (Homepage)",
    `Waktu Masuk: ${waktuWib} WIB`,
    "",
    "Anda dapat langsung membalas email ini untuk menghubungi calon klien tersebut.",
  ].join("\n");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body?.email || "").trim().toLowerCase();

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Format alamat email tidak valid." },
        { status: 400 }
      );
    }

    const apiKey = process.env.BREVO_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "BREVO_API_KEY belum dikonfigurasi di file .env.local server.",
        },
        { status: 500 }
      );
    }

    const senderEmail =
      process.env.BREVO_SENDER_EMAIL?.trim() || "edukasi@vecos.co.id";
    const senderName =
      process.env.BREVO_SENDER_NAME?.trim() || "VECOS Pest Control";
    const replyToEmail =
      process.env.BREVO_REPLY_TO_EMAIL?.trim() || "info@vecos.co.id";
    const salesNotifyEmail =
      process.env.BREVO_SALES_NOTIFY_EMAIL?.trim() || "info@vecos.co.id";
    const pdfUrl =
      process.env.BREVO_GUIDE_PDF_URL?.trim() ||
      "https://vecos.co.id/panduan-vecos.pdf";

    const waktuWib = new Date().toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // 1. Simpan email pengunjung ke database Supabase terlebih dahulu agar lead tidak hilang
    const supabaseUrl =
      process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
      "https://donlwlgxkbwaqwvpizxe.supabase.co";
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
      "sb_publishable_db_kJJKBQAqnKeFgZkOe8Q_PzryHTvf";

    if (supabaseUrl && supabaseKey) {
      try {
        const dbRes = await fetch(`${supabaseUrl}/rest/v1/guide_leads`, {
          method: "POST",
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            email,
            source: "panduan-gratis-homepage",
          }),
        });

        if (!dbRes.ok) {
          console.error(
            "Supabase guide_leads insert warning:",
            await dbRes.text()
          );
        }
      } catch (dbErr) {
        console.error("Supabase guide_leads error:", dbErr);
      }
    }

    const brevoHeaders = {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey,
    };

    const sendBrevoEmail = async (payload: Record<string, unknown>) => {
      const delays = [1000, 2000];
      let res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: brevoHeaders,
        body: JSON.stringify(payload),
      });

      // Retry hingga 2 kali tambahan jika server Brevo mengalami gangguan sementara (5xx / 503)
      for (const delay of delays) {
        if (res.status < 500) break;
        await new Promise((r) => setTimeout(r, delay));
        res = await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: brevoHeaders,
          body: JSON.stringify(payload),
        });
      }
      return res;
    };

    // 2. Kirim Welcome Email + Panduan PDF ke pengunjung (Reply-To ke info@vecos.co.id)
    const welcomeRes = await sendBrevoEmail({
      sender: {
        name: senderName,
        email: senderEmail,
      },
      replyTo: {
        email: replyToEmail,
        name: "VECOS Customer Care",
      },
      to: [{ email }],
      subject: "Dokumen Panduan Deteksi Rayap & Hama Properti - VECOS",
      htmlContent: buildWelcomeEmailHtml(pdfUrl),
      textContent: buildWelcomeEmailText(pdfUrl),
    });

    if (!welcomeRes.ok) {
      const errText = await welcomeRes.text();
      console.error("Brevo welcome email error:", welcomeRes.status, errText);
      let brevoMessage = "";
      try {
        const parsed = JSON.parse(errText);
        brevoMessage = parsed?.message ? ` (${parsed.message})` : "";
      } catch {
        brevoMessage = errText ? ` (${errText.slice(0, 120)})` : "";
      }
      return NextResponse.json(
        {
          error:
            welcomeRes.status === 503
              ? "Server email Brevo sedang mengalami gangguan/overload sementara (503). Data email Anda sudah tersimpan, silakan coba kirim ulang beberapa saat lagi."
              : `Gagal mengirim email panduan melalui Brevo${brevoMessage}`,
        },
        { status: 502 }
      );
    }

    // 3. Kirim Notifikasi Internal ke tim operasional/penjualan (sales@ / info@vecos.co.id)
    const notifyRes = await sendBrevoEmail({
      sender: {
        name: `${senderName} (Notifikasi Website)`,
        email: senderEmail,
      },
      replyTo: {
        email,
      },
      to: [{ email: salesNotifyEmail }],
      subject: `Permintaan Panduan Baru dari ${email}`,
      htmlContent: buildSalesNotificationHtml(email, waktuWib),
      textContent: buildSalesNotificationText(email, waktuWib),
    });

    if (!notifyRes.ok) {
      console.error("Brevo sales notify warning:", await notifyRes.text());
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Send guide route error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses permintaan." },
      { status: 500 }
    );
  }
}
