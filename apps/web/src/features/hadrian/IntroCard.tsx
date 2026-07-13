interface IntroCardProps {
  onStart: () => void;
}

export function IntroCard({ onStart }: IntroCardProps) {
  return (
    <section className="intro-card" aria-labelledby="intro-title">
      <p className="eyebrow">Antalya · MS 130</p>
      <h1 id="intro-title">Bir kapıdan fazlası</h1>
      <p>
        Hadrian Kapısı, İmparator Hadrianus&apos;un Attaleia ziyaretine yapılan anıtsal bir Roma
        girişiydi. Şimdi modern Antalya&apos;dan eski kentin atmosferine adım at ve beş ayrıntıyı
        keşfet.
      </p>
      <button type="button" className="primary-action" onClick={onStart}>
        Keşfet
      </button>
    </section>
  );
}
