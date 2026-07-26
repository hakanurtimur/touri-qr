import type { NextRequest } from "next/server";
import {
  getDemoQrSvg,
  getPublicOrigin,
} from "../../../features/landing/demo-qr";

export async function GET(request: NextRequest) {
  const origin = getPublicOrigin({
    forwardedHost:
      request.headers.get("x-forwarded-host") ?? request.headers.get("host"),
    forwardedProto: request.headers.get("x-forwarded-proto"),
    requestOrigin: request.nextUrl.origin,
  });
  const svg = await getDemoQrSvg(origin);

  return new Response(svg, {
    headers: {
      "Cache-Control":
        "public, max-age=0, s-maxage=300, stale-while-revalidate=600, must-revalidate",
      "Content-Type": "image/svg+xml",
      Vary: "Host, X-Forwarded-Host, X-Forwarded-Proto",
    },
  });
}
