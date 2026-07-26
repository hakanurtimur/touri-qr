import Link from "next/link";
import AntalyaShowcaseMotionClient from "./AntalyaShowcaseMotionClient";
import styles from "./antalya-showcase.module.css";

const LANDSCAPE_SIZES = "100vw";
const PORTRAIT_SIZES = "(max-width: 899px) 100vw";

const DESTINATIONS = [
  {
    name: "Side",
    image: "/images/landing/side-preview.webp",
    alt: "Side Antik Kenti’ndeki Apollon Tapınağı sütunları.",
  },
  {
    name: "Perge",
    image: "/images/landing/perge-preview.webp",
    alt: "Perge Antik Kenti’nin anıtsal çeşme kalıntıları.",
  },
  {
    name: "Termessos",
    image: "/images/landing/termessos-preview.webp",
    alt: "Termessos Antik Kenti’nin dağlarla çevrili tiyatrosu.",
  },
  {
    name: "Kaleiçi",
    image: "/images/landing/kaleici-preview.webp",
    alt: "Antalya Kaleiçi’nin tarihi dokusu ve eski limanı.",
  },
] as const;

function ArrowIcon() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function AntalyaShowcaseSection() {
  return (
    <section
      className={styles.showcase}
      aria-labelledby="antalya-showcase-title"
      data-antalya-showcase
    >
      <figure className={styles.media}>
        <picture>
          <source
            media="(max-width: 899px)"
            type="image/avif"
            srcSet={[
              "/images/landing/side-showcase-portrait-720.avif 720w",
              "/images/landing/side-showcase-portrait-1080.avif 1080w",
            ].join(", ")}
            sizes={PORTRAIT_SIZES}
          />
          <source
            media="(max-width: 899px)"
            type="image/webp"
            srcSet={[
              "/images/landing/side-showcase-portrait-720.webp 720w",
              "/images/landing/side-showcase-portrait-1080.webp 1080w",
            ].join(", ")}
            sizes={PORTRAIT_SIZES}
          />
          <source
            media="(min-width: 900px)"
            type="image/avif"
            srcSet={[
              "/images/landing/side-showcase-768.avif 768w",
              "/images/landing/side-showcase-1280.avif 1280w",
              "/images/landing/side-showcase-1920.avif 1920w",
            ].join(", ")}
            sizes={LANDSCAPE_SIZES}
          />
          <source
            media="(min-width: 900px)"
            type="image/webp"
            srcSet={[
              "/images/landing/side-showcase-768.webp 768w",
              "/images/landing/side-showcase-1280.webp 1280w",
              "/images/landing/side-showcase-1920.webp 1920w",
            ].join(", ")}
            sizes={LANDSCAPE_SIZES}
          />
          <img
            className={styles.photo}
            data-showcase-photo
            src="/images/landing/side-showcase-1280.webp"
            srcSet={[
              "/images/landing/side-showcase-768.webp 768w",
              "/images/landing/side-showcase-1280.webp 1280w",
              "/images/landing/side-showcase-1920.webp 1920w",
            ].join(", ")}
            sizes={LANDSCAPE_SIZES}
            width="1920"
            height="1080"
            alt="Side Antik Kenti’nde gün batımında aydınlanan Apollon Tapınağı sütunları."
            loading="lazy"
            decoding="async"
          />
        </picture>

        <div className={styles.inkWash} aria-hidden="true" />

        <figcaption className={styles.photoCredit}>
          Fotoğraf:{" "}
          <a
            href="https://www.pexels.com/photo/the-temple-of-apollo-in-side-turkey-9023469/"
            rel="external"
          >
            Ruby Ruby
          </a>{" "}
          ·{" "}
          <a href="https://www.pexels.com/" rel="external">
            Pexels
          </a>
        </figcaption>
      </figure>

      <article
        className={styles.panel}
        aria-labelledby="antalya-showcase-title"
        data-showcase-panel
        data-showcase-enter
      >
        <h2 id="antalya-showcase-title">
          Antalya genelinde deneyim için tek katman.
        </h2>
        <p>
          TouriQR, hazır Kaleiçi pilotunu Antalya genelindeki planlı ve aday
          deneyimlerle aynı platform yaklaşımında buluşturur.
        </p>
        <ul className={styles.scopeList}>
          <li>
            <strong>Kaleiçi</strong>
            <span>Hazır pilot</span>
          </li>
          <li>
            <strong>Konyaaltı · Düden–Lara</strong>
            <span>Konsept · Planlanıyor</span>
          </li>
          <li>
            <strong>Perge · Termessos · Side</strong>
            <span>Aday deneyim</span>
          </li>
        </ul>
        <span className={styles.progressRule} aria-hidden="true" />
      </article>

      <div
        className={styles.filmstrip}
        data-showcase-filmstrip
        data-showcase-enter
      >
        <ul
          className={styles.destinationList}
          aria-label="Antalya’daki öne çıkan duraklar"
        >
          {DESTINATIONS.map((destination) => (
            <li className={styles.destination} key={destination.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-showcase-preview
                src={destination.image}
                width="240"
                height="150"
                alt={destination.alt}
                loading="lazy"
                decoding="async"
              />
              <span>{destination.name}</span>
            </li>
          ))}
        </ul>

        <div className={styles.ctaBlock}>
          <p>Misafir demosu yalnızca hazır Kaleiçi pilotunu açar.</p>
          <Link href="/hotel/demo-hotel/plan?source=landing">
            <span>Kaleiçi misafir deneyimini aç</span>
            <ArrowIcon />
          </Link>
        </div>
      </div>

      <AntalyaShowcaseMotionClient />
    </section>
  );
}
