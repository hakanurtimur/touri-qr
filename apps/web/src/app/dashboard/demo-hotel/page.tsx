import type { Metadata } from "next";
import { buildDashboardSummary } from "@/features/dashboard/dashboard-analytics";
import { DEMO_HOTEL_SESSIONS } from "@/features/dashboard/dashboard-fixtures";
import { BusinessDashboard } from "@/features/dashboard/BusinessDashboard";

export const metadata: Metadata = {
  title: "Antalya Hotel Intelligence | TouriQR Demo Hotel",
  description:
    "Antalya genelindeki anonim misafir talebini, deneyim kapsamını, hazır Kaleiçi pilotunu ve statik AI karar önerilerini tek ekranda incele.",
};

export default function DemoHotelDashboardPage() {
  const summary = buildDashboardSummary(DEMO_HOTEL_SESSIONS);

  return (
    <BusinessDashboard
      hotelName="TouriQR Demo Hotel"
      periodLabel="Son 7 gün"
      summary={summary}
    />
  );
}
