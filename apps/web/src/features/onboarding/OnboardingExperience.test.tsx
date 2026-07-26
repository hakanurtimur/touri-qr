// @vitest-environment happy-dom

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { OnboardingExperience } from "./OnboardingExperience";

let container: HTMLDivElement;
let root: Root;

function findButton(label: string) {
  const button = Array.from(document.querySelectorAll("button")).find((item) =>
    item.textContent?.includes(label),
  );

  if (!(button instanceof HTMLButtonElement)) {
    throw new Error(`Button not found: ${label}`);
  }

  return button;
}

function click(label: string) {
  act(() => {
    findButton(label).click();
  });
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & {
      IS_REACT_ACT_ENVIRONMENT?: boolean;
    }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);

  act(() => {
    root.render(<OnboardingExperience />);
  });
});

afterEach(() => {
  act(() => {
    root.unmount();
  });
  container.remove();
  vi.useRealTimers();
});

describe("OnboardingExperience", () => {
  it("preserves answers after forward and back navigation", () => {
    click("Başlayalım");
    click("Partnerimle");
    click("Yarım gün");
    click("Devam et");

    expect(document.body.textContent).toContain("Nasıl bir Antalya deneyimi");

    click("Geri");

    expect(findButton("Partnerimle").getAttribute("aria-pressed")).toBe("true");
    expect(findButton("Yarım gün").getAttribute("aria-pressed")).toBe("true");
  });

  it("generates a deterministic route and reveals its experience link", () => {
    vi.useFakeTimers();

    click("Başlayalım");
    click("Partnerimle");
    click("Yarım gün");
    click("Devam et");
    click("Tarih ve mimari");
    click("Yerel yaşam");
    click("Devam et");
    click("Devam et");
    click("Devam et");
    click("Hafif rota");
    click("Kişisel rotamı oluştur");

    expect(document.body.textContent).toContain("Rotan hazırlanıyor");

    act(() => {
      vi.advanceTimersByTime(1400);
    });

    expect(document.body.textContent).toContain("Kaleiçi’nin Zaman Katmanları");
    expect(
      document.querySelector<HTMLAnchorElement>(
        'a[href*="plan=history-culture"]',
      )?.getAttribute("href"),
    ).toContain("mode=simple");
  });
});
