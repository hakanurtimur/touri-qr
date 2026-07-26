import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TouriQRLogo } from "./TouriQRLogo";

function renderLogo(surface: "dark" | "light") {
  return renderToStaticMarkup(<TouriQRLogo surface={surface} />);
}

describe("TouriQRLogo", () => {
  it("uses the approved dark-surface horizontal lockup", () => {
    expect(renderLogo("dark")).toContain(
      "/brand/touriqr-logo-horizontal-primary-dark.svg",
    );
  });

  it("uses the approved light-surface horizontal lockup", () => {
    expect(renderLogo("light")).toContain(
      "/brand/touriqr-logo-horizontal-primary-light.svg",
    );
  });

  it("keeps the lockup accessible and at its minimum approved width", () => {
    const html = renderToStaticMarkup(
      <TouriQRLogo surface="light" compact className="header-logo" />,
    );

    expect(html).toContain('alt="TouriQR"');
    expect(html).toContain('width="120"');
    expect(html).toContain("header-logo");
  });
});
