import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const pixelHigh = localFont({
  src: "./fonts/PixelHigh.ttf",
  variable: "--font-pixel-high",
  weight: "400",
  display: "swap",
  fallback: ["monospace"],
  adjustFontFallback: false,
});

const pixelMid = localFont({
  src: "./fonts/PixelMiddle.ttf",
  variable: "--font-pixel-mid",
  weight: "400",
  display: "swap",
  fallback: ["monospace"],
  adjustFontFallback: false,
});

const pixelSmall = localFont({
  src: "./fonts/PixelSmall.ttf",
  variable: "--font-pixel-small",
  weight: "400",
  display: "swap",
  fallback: ["monospace"],
  adjustFontFallback: false,
});

const m3x6 = localFont({
  src: "./fonts/m3x6.ttf",
  variable: "--font-m3x6",
  weight: "400",
  display: "swap",
  fallback: ["monospace"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Krishna Bhardwaj — Isometric Portfolio OS",
  description:
    "Interactive isometric 2D indie-game desk portfolio with real-time keyboard and mouse tracking and a Windows XP-inspired portfolio OS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${pixelHigh.variable} ${pixelMid.variable} ${pixelSmall.variable} ${m3x6.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0e0b16] text-slate-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
