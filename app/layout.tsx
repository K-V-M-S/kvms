import type { Metadata } from "next";
import { Outfit, Figtree } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { site } from "@/lib/site";
import { MotionRoot } from "@/components/motion/MotionRoot";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Technology that moves humanity forward`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "KVMSLabs",
    "Sovereign Symbiotic Intelligence",
    "software product studio",
    "secure engineering",
    "intelligent software",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Technology that moves humanity forward`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/brand/kvmslabs-logo.webp" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${figtree.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-paper focus:px-5 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <MotionRoot>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </MotionRoot>
      </body>
    </html>
  );
}
