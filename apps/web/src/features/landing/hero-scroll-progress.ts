export type HeroProgressGeometry = {
  top: number;
  height: number;
  viewportHeight: number;
};

export function calculateHeroProgress({
  top,
  height,
  viewportHeight,
}: HeroProgressGeometry) {
  const distance = Math.max(1, height - viewportHeight);

  return Math.min(1, Math.max(0, -top / distance));
}
