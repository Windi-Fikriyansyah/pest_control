import crypto from "crypto";

function getSecret(): string {
  return (
    process.env.CRON_SECRET?.trim() ||
    process.env.BREVO_API_KEY?.trim() ||
    "vecos_newsletter_secret"
  );
}

export function createUnsubscribeToken(email: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(email.trim().toLowerCase())
    .digest("hex")
    .slice(0, 24);
}

export function verifyUnsubscribeToken(email: string, token: string): boolean {
  const expected = createUnsubscribeToken(email);
  if (token.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}
