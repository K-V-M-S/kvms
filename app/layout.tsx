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

/* Rendered by `app/og.png/route.tsx` from `app/_og/card.tsx`. */
const shareCard = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${site.name}: Building useful technology for everyone`,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: Building useful technology for everyone`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "KVMSLabs",
    "useful technology",
    "software products",
    "applications and tools",
    "developer tools",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name}: Building useful technology for everyone`,
    description: site.description,
    images: [shareCard],
  },
  /* A relative canonical. Next resolves it against `metadataBase` together
     with the pathname of the page being rendered, so every route declares
     itself rather than all seventeen of them pointing at the home page. The
     site had no canonical at all, which leaves it to the crawler to guess
     whether /products and /products/ are one page or two. */
  alternates: { canonical: "./" },
  twitter: { card: "summary_large_image", images: [shareCard] },
  /* No `icons` here on purpose. This pointed at the full 1254px brand mark,
     169KB of it, which every page then downloaded as its favicon on top of
     the 6KB 128px copy the navigation actually draws -- the
     single heaviest request on the site, spent on a 16px square. The icons
     are files now: `app/icon.png`, `app/apple-icon.png` and the existing
     `app/favicon.ico`, which Next finds by name, fingerprints and serves at
     the sizes they are actually drawn at. */
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${outfit.variable} ${figtree.variable}`}>
      {/* Browser extensions (password managers, ColorZilla, Grammarly and the
          like) add their own attributes to <body> before React hydrates, which
          React reports as a mismatch we cannot fix from here. This silences the
          warning for this element's attributes only; its children are still
          checked normally. */}
      <body suppressHydrationWarning>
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
