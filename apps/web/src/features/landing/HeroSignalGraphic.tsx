import styles from "./hero.module.css";

const NETWORK_NODES = [
  {
    id: "kaleici",
    label: "Kaleiçi",
    status: "live",
    meta: "Canlı",
  },
  {
    id: "perge",
    label: "Perge",
    status: "expansion",
    meta: "Sırada",
  },
  {
    id: "termessos",
    label: "Termessos",
    status: "expansion",
    meta: "Sırada",
  },
  {
    id: "side",
    label: "Side",
    status: "expansion",
    meta: "Sırada",
  },
] as const;

const PROGRESS_STEPS = ["Şehir", "Sinyal", "Deneyim"] as const;

export function HeroSignalGraphic() {
  return (
    <div className={styles.signalLayer}>
      <svg
        className={styles.networkRoute}
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1200 240"
        preserveAspectRatio="none"
      >
        <path
          className={styles.networkRouteBase}
          pathLength="1"
          d="M320 162C430 66 548 58 654 116C770 178 890 175 1158 48"
        />
        <path
          className={styles.networkRouteActive}
          data-hero-active-path
          pathLength="1"
          d="M320 162C430 66 548 58 654 116C770 178 890 175 1158 48"
        />
      </svg>

      <ol className={styles.networkNodes} aria-label="Antalya deneyim ağı">
        {NETWORK_NODES.map((node, index) => (
          <li
            key={node.id}
            data-hero-network-node={node.id}
            data-node-status={node.status}
            data-node-index={index}
          >
            <span className={styles.nodeMarker} aria-hidden="true">
              <i />
            </span>
            <span className={styles.nodeCopy}>
              <strong>{node.label}</strong>
              <small>{node.meta}</small>
            </span>
          </li>
        ))}
      </ol>

      <div className={styles.handoff} data-hero-handoff>
        <span className={styles.handoffLabel}>Kaleiçi · canlı erişim</span>
        <span className={styles.qrTile}>
          {/* Static generated SVG retains its exact module geometry. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/landing/hadrian-route-qr.svg" alt="" />
        </span>
        <span className={styles.handoffArrow} aria-hidden="true">
          <i />
        </span>
        <span className={styles.browserCue}>
          <span className={styles.browserBar} aria-hidden="true">
            <i />
            <i />
            <i />
            <b>touriqr.com</b>
          </span>
          <strong>Tarayıcıda açılır</strong>
          <span className={styles.browserProducts}>
            <span>3B hikâye</span>
            <span>Kişisel rota</span>
            <span>AI rehber</span>
          </span>
        </span>
      </div>

      <ol
        className={styles.progressIndex}
        aria-label="Hero ilerleme durumu"
        data-hero-progress-index
      >
        {PROGRESS_STEPS.map((step, index) => (
          <li key={step} data-progress-step={index + 1}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {step}
          </li>
        ))}
      </ol>

      <p className={styles.srOnly}>
        Fiziksel duraktaki QR kod, TouriQR deneyimini telefon tarayıcısında açar.
      </p>
    </div>
  );
}
