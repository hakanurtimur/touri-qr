import type { HadrianStory } from "./hadrian-stories";

interface StorySheetProps {
  story: HadrianStory;
  visitedCount: number;
  onClose: () => void;
  onReset: () => void;
}

export function StorySheet({ story, visitedCount, onClose, onReset }: StorySheetProps) {
  return (
    <aside className="story-sheet" aria-live="polite" aria-labelledby="story-title">
      <div className="story-sheet__header">
        <div>
          <p className="eyebrow">{story.eyebrow}</p>
          <p className="story-progress">{visitedCount}/5 keşfedildi</p>
        </div>
        <button
          type="button"
          className="icon-action"
          aria-label="Hikâye kartını kapat"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <h2 id="story-title">{story.title}</h2>
      {story.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <button type="button" className="text-action" onClick={onReset}>
        Görünümü sıfırla
      </button>
    </aside>
  );
}
