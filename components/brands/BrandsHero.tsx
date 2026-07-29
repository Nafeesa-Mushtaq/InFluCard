import { LogoCarousel } from "@/components/brands/LogoCarousel";
import { VideoText } from "@/components/brands/VideoText";
import { brands } from "@/lib/content";

import styles from "./brands.module.css";

export function BrandsHero() {
  const { hero } = brands;

  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <span className={styles.badge}>{hero.badge}</span>

        <h1 className={styles.heading}>
          <VideoText
            lines={hero.titleLines}
            videoSrc={hero.videoSrc}
            poster={hero.poster}
          />
        </h1>

        <p className={styles.description}>{hero.description}</p>
      </div>

      <div className={styles.carouselWrapper}>
        <LogoCarousel />
      </div>
    </section>
  );
}
