import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://touriqr.com";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bodoni",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TouriQR · Antalya'nın hikâyelerine açılan rota",
    template: "%s · TouriQR",
  },
  description:
    "Antalya'nın kültürel duraklarını, hesap gerektirmeyen 3B hikâyeler ve seçilmiş rotalarla keşfet.",
  applicationName: "TouriQR",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#081018",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      className={`${manrope.variable} ${bodoniModa.variable}`}
      lang="tr"
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}
