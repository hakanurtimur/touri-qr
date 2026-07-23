import type { Metadata, Viewport } from "next";
import "./globals.css";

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
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
