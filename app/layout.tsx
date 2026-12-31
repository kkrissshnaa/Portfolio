import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krishna Bhardwaj — Isometric Portfolio OS",
  description:
    "Interactive isometric 2D indie-game desk portfolio with real-time keyboard and mouse tracking and a Windows XP-inspired portfolio OS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0e0b16] text-slate-100 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
