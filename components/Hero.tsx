import { getYearSpan } from "@/data/projects";
import { site } from "@/data/site";
import styles from "./Hero.module.css";

export function Hero() {
  const years = getYearSpan();

  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <p className={styles.edge}>Design portfolio — selected works</p>
      <div className={styles.stage}>
        <div className={styles.topline}>
          <p>{site.role}</p>
          {years ? <p>{years}</p> : null}
        </div>
        <h1 id="hero-title" className={styles.word}>
          portfolio
        </h1>
        <div className={styles.meta}>
          <p className={styles.name}>{site.name}</p>
          <div className={styles.rule} aria-hidden="true" />
          <p className={styles.intro}>{site.intro}</p>
        </div>
      </div>
      <a className={styles.scroll} href="#about">
        <span>About</span>
        <span className={styles.line} aria-hidden="true" />
      </a>
    </section>
  );
}
