import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bodoni",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TouriQR · Antalya'nın hikâyelerine açılan rota",
    template: "%s · TouriQR",
  },
  description:
    "Antalya'nın kültürel duraklarını, hesap gerektirmeyen 3B hikâyeler ve seçilmiş rotalarla keşfet.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#081018",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${manrope.variable} ${bodoni.variable}`}>
      <body>{children}</body>
    </html>
  );
}
