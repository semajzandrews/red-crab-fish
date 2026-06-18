import type { Metadata, Viewport } from "next";
import { Khand, Caveat } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import Reveal from "./components/Reveal";
import Cursor from "./components/Cursor";

const khand = Khand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-khand",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f5ecd9",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Red Crab & Fish · The block's fish market in City of Orange, NJ",
  description:
    "The neighborhood fish market on Park Street in City of Orange, NJ. Wild-caught fish at market price, cleaned and filleted your way, fried or steamed to order. The whiting sandwich the block runs on. Cash, card and EBT. Open 7 days.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${khand.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=gambetta@400,500,700&f[]=gambetta-italic@400,500&f[]=supreme@400,500,700&display=swap"
        />
      </head>
      <body>
        <SmoothScroll />
        <Reveal />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
