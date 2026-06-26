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
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&f[]=gambetta@400,500&display=swap"
        />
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
