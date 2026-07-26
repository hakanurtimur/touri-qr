import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import QRCode from "qrcode";
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { GET } from "../../app/api/demo-qr/route";
import { getDemoOnboardingUrl } from "./demo-qr";

vi.mock("qrcode", () => ({
  default: {
    toString: vi.fn().mockResolvedValue("<svg data-demo-qr />"),
  },
}));

describe("demo QR", () => {
  it("ships only the dynamic QR runtime dependency and no legacy generator script", () => {
    const packageJson = JSON.parse(
      readFileSync(resolve(process.cwd(), "package.json"), "utf8"),
    ) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
      scripts?: Record<string, string>;
    };

    expect(packageJson.dependencies).toHaveProperty("qrcode");
    expect(packageJson.devDependencies).not.toHaveProperty("qrcode");
    expect(packageJson.scripts).not.toHaveProperty("generate:hero-qr");
  });

  it("builds an absolute onboarding URL from the request origin", () => {
    expect(
      getDemoOnboardingUrl("https://touriqr.vercel.app", "qr"),
    ).toBe(
      "https://touriqr.vercel.app/hotel/demo-hotel/plan?source=qr",
    );
  });

  it("encodes the current host with the approved high-contrast SVG options", async () => {
    const response = await GET(
      new NextRequest("https://hotel.example/api/demo-qr"),
    );

    expect(QRCode.toString).toHaveBeenCalledWith(
      "https://hotel.example/hotel/demo-hotel/plan?source=qr",
      {
        color: {
          dark: "#071A20",
          light: "#F7F3EA",
        },
        errorCorrectionLevel: "M",
        margin: 4,
        type: "svg",
      },
    );
    expect(await response.text()).toBe("<svg data-demo-qr />");
    expect(response.headers.get("content-type")).toBe("image/svg+xml");
    expect(response.headers.get("cache-control")).toMatch(
      /^public, .*(?:s-maxage|must-revalidate)/,
    );
    expect(response.headers.get("vary")).toMatch(/host/i);
  });
});
