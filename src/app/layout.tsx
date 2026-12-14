import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jeseem Tours & Travels | Trusted Since 1985 — Alappuzha, Kerala",
  description:
    "Trusted since 1985 in Alappuzha — customized international holidays (Georgia, Malaysia, Vietnam, Bali), Lakshadweep & Kashmir escapes, Muharram Umrah, IATA flight ticketing, and 2-day Saudi visit visas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} scroll-smooth`}>
      <body className="font-sans bg-white text-[#111111] antialiased selection:bg-[#D81B60]/15 selection:text-[#D81B60]">
        {children}
      </body>
    </html>
  );
}
