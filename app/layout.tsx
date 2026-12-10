import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { getProfile } from "@/lib/queries";
import { SiteAnalytics } from "@/components/site/SiteAnalytics";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProfile();
  const title = `${p.name} — ${p.role}`;
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: { default: title, template: `%s — ${p.name}` },
    description: p.tagline,
    openGraph: { title, description: p.tagline, type: "website" },
    twitter: { card: "summary_large_image", title, description: p.tagline },
  };
}

export const viewport: Viewport = { themeColor: "#060608", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body className="font-sans">
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
