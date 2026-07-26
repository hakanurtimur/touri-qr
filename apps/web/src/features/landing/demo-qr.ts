import QRCode from "qrcode";

export type DemoOnboardingSource = "landing" | "qr";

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
