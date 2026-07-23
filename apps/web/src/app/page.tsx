import { LandingPage } from "@/features/landing/LandingPage";
import { Bodoni_Moda, Manrope } from "next/font/google";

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

export default function Home() {
  return (
    <div className={`${manrope.variable} ${bodoni.variable}`}>
      <LandingPage />
    </div>
  );
}
