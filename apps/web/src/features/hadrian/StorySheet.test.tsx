import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { HADRIAN_STORIES } from "./hadrian-stories";
import { StorySheet } from "./StorySheet";

describe("StorySheet", () => {
  it("renders the selected story, progress, and accessible actions", () => {
    const html = renderToStaticMarkup(
      <StorySheet
        story={HADRIAN_STORIES.city_threshold}
        visitedCount={2}
        onClose={() => undefined}
        onReset={() => undefined}
      />,
    );
    expect(html).toContain("Attaleia&#x27;ya eşik");
    expect(html).toContain("2/5 keşfedildi");
    expect(html).toContain('aria-label="Hikâye kartını kapat"');
    expect(html).toContain("Görünümü sıfırla");
  });
});
