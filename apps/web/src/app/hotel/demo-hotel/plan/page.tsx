import type { Metadata } from "next";
import { OnboardingExperience } from "@/features/onboarding/OnboardingExperience";

export const metadata: Metadata = {
  title: "Kişisel Rotanı Hazırla",
  description:
    "TouriQR Demo Hotel’den başlayarak zamanına ve ilgi alanlarına uygun kişisel Kaleiçi rotanı hazırla.",
};

export default function DemoHotelPlanPage() {
  return <OnboardingExperience />;
}
