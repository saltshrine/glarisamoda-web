import type { Metadata } from "next";
import { Bodoni_Moda, Inter } from "next/font/google";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GLARISAMODA — Handmade Shoes | Stepping Up Your Style",
  description:
    "Nyaman & ringan untuk langkah kakimu. Garansi sampai 30 hari, Fast Order 24 hours.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${bodoni.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-white text-[#141414] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}