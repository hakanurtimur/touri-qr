import QRCode from "qrcode";

export type DemoOnboardingSource = "landing" | "qr";

type PublicOriginInput = {
  forwardedHost?: string | null;
  forwardedProto?: string | null;
  requestOrigin: string;
};

export function getPublicOrigin({
  forwardedHost,
  forwardedProto,
  requestOrigin,
}: PublicOriginInput) {
  const host = forwardedHost?.split(",")[0]?.trim();

  if (!host) {
    return requestOrigin;
  }

  const protocol =
    forwardedProto?.split(",")[0]?.trim().toLowerCase() === "http"
      ? "http"
      : "https";

  return new URL(`${protocol}://${host}`).origin;
}

export function getDemoOnboardingUrl(
  origin: string,
  source: DemoOnboardingSource,
) {
  const url = new URL("/hotel/demo-hotel/plan", origin);
  url.searchParams.set("source", source);

  return url.toString();
}

export function getDemoQrSvg(origin: string) {
  return QRCode.toString(getDemoOnboardingUrl(origin, "qr"), {
    color: {
      dark: "#071A20",
      light: "#F7F3EA",
    },
    errorCorrectionLevel: "M",
    margin: 4,
    type: "svg",
  });
}
