import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arizona RP Extractor — Professional Reverse Engineering SaaS",
  description: "A professional tool for dumping scripts, CEF interfaces, models, and assets from the game.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className="antialiased bg-black text-[#f4f4f5]">
        {children}
      </body>
    </html>
  );
}
