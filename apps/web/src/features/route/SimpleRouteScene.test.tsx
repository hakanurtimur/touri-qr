import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getKaleiciRoute } from "./route-content";
import { SimpleRouteScene } from "./SimpleRouteScene";

describe("SimpleRouteScene", () => {
  it("renders route progress and a cartographic stop visual without WebGL", () => {
    const route = getKaleiciRoute("photo-sunset");
    const simpleHtml = renderToStaticMarkup(
      <SimpleRouteScene
        activeIndex={1}
        stop={route.stops[1]}
        stopCount={route.stops.length}
      />,
    );

    expect(simpleHtml).toContain('data-experience-mode="simple"');
    expect(simpleHtml).toContain("Hesapçı Sokak");
    expect(simpleHtml).toContain("02 / 04");
    expect(simpleHtml).toContain('aria-label="Rota ilerlemesi: 2 / 4"');
    expect(simpleHtml).not.toContain("<canvas");
  });
});
