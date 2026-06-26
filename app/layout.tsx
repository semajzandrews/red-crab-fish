import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import Reveal from "./components/Reveal";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-jb",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f4f8f8",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const TITLE = "Red Crab & Fish · Fresh seafood market in City of Orange, NJ";
const DESC =
  "The fish market on Park Street in City of Orange, NJ for 32 years. Wild whole fish on ice at market price, cleaned and filleted your way, fried and steamed to order. Catfish, whiting, snapper, blue crab, shrimp. Cash, card and EBT. Open 7 days.";

export const metadata: Metadata = {
  metadataBase: new URL("https://red-crab-fish.vercel.app"),
  title: TITLE,
  description: DESC,
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Fonts self-hosted from /public/fonts (see globals.css @font-face). No CDN dependency. */}
        <link rel="preload" href="/fonts/clash-display-600.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/satoshi-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <style
          dangerouslySetInnerHTML={{
            __html: `:root{--font-clash:'Clash Display';--font-satoshi:'Satoshi';--font-gambetta:'Gambetta';}`,
          }}
        />
      </head>
      <body>
        <SmoothScroll />
        <Reveal />
        {children}
      </body>
    </html>
  );
}
