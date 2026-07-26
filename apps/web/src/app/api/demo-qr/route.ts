import type { NextRequest } from "next/server";
import { getDemoQrSvg } from "../../../features/landing/demo-qr";

export async function GET(request: NextRequest) {
  const svg = await getDemoQrSvg(request.nextUrl.origin);

  return new Response(svg, {
    headers: {
      "Cache-Control":
        "public, max-age=0, s-maxage=300, stale-while-revalidate=600, must-revalidate",
      "Content-Type": "image/svg+xml",
      Vary: "Host",
    },
  });
}
