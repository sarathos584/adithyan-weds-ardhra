import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
].join("; ");

export async function GET() {
  const snapshot = await readFile(join(process.cwd(), "reference", "amorette.html"), "utf8");

  return new Response(snapshot, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": contentSecurityPolicy,
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
