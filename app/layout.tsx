import type { Metadata } from "next";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "../public/wedding/fonts/malayalam.css";
import "./globals.css";
import { ceremony, couple } from "./invitations";

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: configuredUrl ? new URL(configuredUrl) : vercelUrl ? new URL(`https://${vercelUrl}`) : undefined,
  title: `${couple} · വിവാഹ ക്ഷണക്കത്ത്`,
  description: `${couple} വിവാഹം · ${ceremony.dateLabel}`,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ml"><body id="top">{children}</body></html>;
}
