import { LANDING_SECTION_COPY } from "./landing-content";
import { TouriQRLogo } from "../../components/brand/TouriQRLogo";
import styles from "./landing-content-sections.module.css";

const coastImageBasePath = "/images/landing/antalya-coast";

export function ClosingSection() {
  return (
    <section
      className={`${styles.chapter} ${styles.closing}`}
      data-content-section="closing"
      data-motion-section="closing"
      aria-labelledby="closing-heading"
    >
      <picture className={styles.closingMedia}>
        <source
          type="image/avif"
          srcSet={`${coastImageBasePath}-768.avif 768w, ${coastImageBasePath}-1280.avif 1280w, ${coastImageBasePath}-1920.avif 1920w`}
          sizes="100vw"
        />
        <source
          type="image/webp"
          srcSet={`${coastImageBasePath}-768.webp 768w, ${coastImageBasePath}-1280.webp 1280w, ${coastImageBasePath}-1920.webp 1920w`}
          sizes="100vw"
        />
        <img
          className={styles.closingImage}
          src={`${coastImageBasePath}-1280.webp`}
          loading="lazy"
          decoding="async"
          width={1920}
          height={1080}
          alt="Antalya kıyısı boyunca uzanan kent ve Akdeniz manzarası."
        />
      </picture>

      <p className={styles.closingCredit}>
        Fotoğraf: {" "}
        <a href="https://www.pexels.com/photo/aerial-view-of-the-antalya-coast-20251333/">
          Engin Akyurt
        </a>{" "}
        · {" "}
        <a href="https://www.pexels.com/">Pexels</a>
      </p>

      <h2 className={styles.closingTitle} id="closing-heading">
        {LANDING_SECTION_COPY.closingStatement}
      </h2>
      <div className={styles.closingActions}>
        <a
          className={styles.closingCta}
          href={LANDING_SECTION_COPY.primaryCtaHref}
        >
          {LANDING_SECTION_COPY.primaryCta}
        </a>
        <a
          className={styles.closingSecondaryCta}
          href={LANDING_SECTION_COPY.secondaryCtaHref}
        >
          {LANDING_SECTION_COPY.secondaryCta}
        </a>
      </div>

      <footer className={styles.closingFooter}>
        <TouriQRLogo compact surface="dark" />
        <div>
          <p>{LANDING_SECTION_COPY.footerPilotNote}</p>
          <a href="/photo-credits.txt">
            {LANDING_SECTION_COPY.footerPhotoCreditsLabel}
          </a>
        </div>
      </footer>
    </section>
  );
}
