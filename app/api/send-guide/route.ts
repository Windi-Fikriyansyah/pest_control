import { NextRequest, NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildWelcomeEmailHtml(pdfUrl: string): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Panduan Gratis Deteksi Hama - VECOS</title>
</head>
<body style="margin:0;padding:0;background-color:#eef1f5;font-family:'Plus Jakarta Sans',Arial,Helvetica,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#eef1f5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:20px;overflow:hidden;border:1px solid #e4e4e7;box-shadow:0 10px 25px rgba(0,0,0,0.06);">
          
          <!-- Header Merah Khas VECOS -->
          <tr>
            <td style="background-color:#C81E27;padding:24px 32px;text-align:left;">
              <span style="font-size:26px;font-weight:900;letter-spacing:2px;color:#ffffff;text-transform:uppercase;display:inline-block;">
                VECOS
              </span>
              <span style="display:block;font-size:11px;font-weight:700;color:#fee2e2;letter-spacing:1px;text-transform:uppercase;margin-top:4px;">
                Professional Pest Control &amp; Termite Protection
              </span>
            </td>
          </tr>

          <!-- Konten Utama -->
          <tr>
            <td style="padding:32px 32px 24px 32px;">
              <p style="margin:0 0 12px 0;font-size:12px;font-weight:800;color:#C81E27;text-transform:uppercase;letter-spacing:0.8px;">
                Panduan Eksklusif Untuk Anda
              </p>

              <h1 style="margin:0 0 16px 0;font-size:22px;line-height:1.3;font-weight:900;color:#09090b;">
                Jangan Biarkan Hama Merusak Rumah &amp; Kesehatan Keluarga Anda
              </h1>

              <p style="margin:0 0 18px 0;font-size:14px;line-height:1.65;color:#3f3f46;">
                Halo! Terima kasih telah menghubungi <strong>VECOS Pest Control</strong>. Sesuai permintaan Anda, berikut adalah akses panduan praktis cara mendeteksi serangan rayap dan hama tersembunyi sebelum kerusakan semakin parah.
              </p>

              <!-- Kotak Ringkasan Isi Panduan -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;margin-bottom:24px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <p style="margin:0 0 10px 0;font-size:13px;font-weight:800;color:#09090b;">
                      Apa yang akan Anda pelajari di panduan ini:
                    </p>
                    <p style="margin:0 0 6px 0;font-size:13px;line-height:1.5;color:#52525b;">
                      &#10003;&nbsp; 7 tanda awal serangan rayap di struktur kayu &amp; dinding rumah
                    </p>
                    <p style="margin:0 0 6px 0;font-size:13px;line-height:1.5;color:#52525b;">
                      &#10003;&nbsp; Titik rawan masuknya tikus, kecoa Jerman, dan nyamuk di hunian
                    </p>
                    <p style="margin:0;font-size:13px;line-height:1.5;color:#52525b;">
                      &#10003;&nbsp; Langkah pencegahan aman untuk keluarga &amp; hewan peliharaan
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Tombol Utama Unduh PDF -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:14px;">
                <tr>
                  <td align="center">
                    <a href="${pdfUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:#C81E27;color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;padding:14px 28px;border-radius:12px;letter-spacing:0.5px;text-transform:uppercase;">
                      Unduh Panduan Gratis (PDF)
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Tombol Sekunder Inspeksi Gratis -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:24px;">
                <tr>
                  <td align="center">
                    <a href="https://vecos.co.id/#form-survey" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:#f4f4f5;color:#18181b;font-size:13px;font-weight:700;text-decoration:none;padding:12px 24px;border-radius:12px;border:1px solid #e4e4e7;">
                      Jadwalkan Survey Lokasi Gratis (Rp 0) &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:13px;line-height:1.6;color:#52525b;border-top:1px solid #f4f4f5;padding-top:18px;">
                <strong>Butuh konsultasi cepat, tanya estimasi harga jasa, atau ingin langsung dijadwalkan survey?</strong><br />
                Anda cukup <strong>membalas (Reply) email ini</strong>, dan pesan Anda akan langsung diterima oleh tim layanan pelanggan kami di <a href="mailto:info@vecos.co.id" style="color:#C81E27;font-weight:700;text-decoration:none;">info@vecos.co.id</a>.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#fafafa;padding:18px 32px;border-top:1px solid #e4e4e7;text-align:center;">
              <p style="margin:0 0 4px 0;font-size:12px;font-weight:700;color:#27272a;">
                PT Vecos Intitama Mulya
              </p>
              <p style="margin:0;font-size:11px;color:#71717a;">
                Layanan Pengendalian Hama Profesional &bull; <a href="https://vecos.co.id" style="color:#C81E27;text-decoration:none;">vecos.co.id</a>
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

function buildSalesNotificationHtml(subscriberEmail: string, waktuWib: string): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>Lead Baru Panduan Gratis - VECOS</title>
</head>
<body style="margin:0;padding:0;background-color:#eef1f5;font-family:Arial,Helvetica,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="padding:24px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e4e4e7;">
          <tr>
            <td style="background-color:#C81E27;padding:18px 24px;">
              <span style="font-size:18px;font-weight:900;color:#ffffff;letter-spacing:1px;">
                NOTIFIKASI LEAD BARU &bull; VECOS
              </span>
            </td>
          </tr>
          <tr>
            <td style="padding:24px;">
              <p style="margin:0 0 14px 0;font-size:14px;color:#3f3f46;line-height:1.5;">
                Ada calon klien baru yang meminta <strong>Panduan Gratis &amp; Akses Prioritas Promo Inspeksi</strong> melalui website utama:
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:18px;">
                <tr>
                  <td style="padding:16px;">
                    <p style="margin:0 0 8px 0;font-size:13px;color:#52525b;">
                      <strong>Email Pengunjung:</strong><br />
                      <a href="mailto:${subscriberEmail}" style="color:#C81E27;font-weight:800;font-size:15px;text-decoration:none;">${subscriberEmail}</a>
                    </p>
                    <p style="margin:0 0 8px 0;font-size:13px;color:#52525b;">
                      <strong>Sumber Form:</strong> Section Panduan Gratis (Homepage)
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

    const brevoHeaders = {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey,
    };

    // 1. Kirim Welcome Email + Panduan PDF ke pengunjung (Reply-To ke info@vecos.co.id)
    const welcomeRes = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: brevoHeaders,
      body: JSON.stringify({
        sender: {
          name: senderName,
          email: senderEmail,
        },
        replyTo: {
          email: replyToEmail,
          name: "VECOS Customer Care",
        },
        to: [{ email }],
        subject:
          "Panduan Gratis: Cara Mendeteksi Rayap & Hama Tersembunyi — VECOS",
        htmlContent: buildWelcomeEmailHtml(pdfUrl),
      }),
    });

    if (!welcomeRes.ok) {
      const errDetail = await welcomeRes.text();
      console.error("Brevo welcome email error:", errDetail);
      return NextResponse.json(
        { error: "Gagal mengirim email panduan melalui Brevo." },
        { status: 502 }
      );
    }

    // 2. Kirim Notifikasi Internal ke tim operasional/penjualan (sales@ / info@vecos.co.id)
    const notifyRes = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: brevoHeaders,
      body: JSON.stringify({
        sender: {
          name: `${senderName} (Notifikasi Website)`,
          email: senderEmail,
        },
        replyTo: {
          email,
        },
        to: [{ email: salesNotifyEmail }],
        subject: `[Lead Panduan Gratis] Permintaan Baru dari ${email}`,
        htmlContent: buildSalesNotificationHtml(email, waktuWib),
      }),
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
