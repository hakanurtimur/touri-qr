import type { Metadata, Viewport } from "next";
import { LandingPage } from "@/features/landing/LandingPage";
import { Archivo } from "next/font/google";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-city",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#071a20",
};

export const metadata: Metadata = {
  title: "TouriQR Hotel Intelligence · Antalya misafir deneyimi",
  description:
    "Oteller için tek QR ile hesap gerektirmeyen Antalya misafir deneyimi ve anonim karar bağlamı. Kaleiçi hazır pilot; diğer Antalya deneyimleri planlanıyor.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "TouriQR",
    locale: "tr_TR",
    url: "/",
    title: "TouriQR Hotel Intelligence · Antalya misafir deneyimi",
    description:
      "Oteller için tek QR ile hesap gerektirmeyen Antalya misafir deneyimi ve anonim karar bağlamı. Kaleiçi hazır pilot.",
  },
  twitter: {
    card: "summary_large_image",
    title: "TouriQR Hotel Intelligence · Antalya misafir deneyimi",
    description:
      "Oteller için tek QR ile hesap gerektirmeyen Antalya misafir deneyimi ve anonim karar bağlamı. Kaleiçi hazır pilot.",
  },
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://touriqr.com";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "TouriQR",
      url: SITE_URL,
      email: "hello@touriqr.com",
      description:
        "Otellerin misafir deneyimini Antalya genelindeki planlı ve aday deneyimlerle buluşturan, Kaleiçi hazır pilotuna sahip karar bağlamı platformu.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "TouriQR",
      url: SITE_URL,
      description:
        "Antalya genelinde hesap gerektirmeyen misafir deneyimi ve oteller için anonim karar bağlamı.",
      inLanguage: "tr",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <div className={archivo.variable}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingPage />
    </div>
  );
}
