import type { Metadata } from "next";
import { HadrianExperienceClient } from "@/features/hadrian/HadrianExperienceClient";

export const metadata: Metadata = {
  title: "Hadrian Kapısı deneyimi",
  description: "Hadrian Kapısı'nı beş hikâye noktasıyla keşfet.",
};

export default function HadrianExperiencePage() {
  return <HadrianExperienceClient />;
}
