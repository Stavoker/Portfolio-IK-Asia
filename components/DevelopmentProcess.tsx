import { processIntro, stages } from "@/data/process";
import { Reveal } from "./Reveal";
import styles from "./DevelopmentProcess.module.css";

export function DevelopmentProcess() {
  return (
    <section className={styles.process} id="process" aria-labelledby="process-title">
      <Reveal>
        <header className={styles.header}>
          <div>
            <p className={styles.kicker}>
              <span>03</span> — Development process
            </p>
            <h2 id="process-title">
              Development
              <span>process</span>
            </h2>
          </div>
          <p className={styles.lead}>{processIntro}</p>
        </header>
      </Reveal>
      <ol className={styles.list}>
        {stages.map((stage, index) => (
          <li key={stage.id}>
            <Reveal>
              <article
                className={styles.stage}
                data-side={index % 2 === 0 ? "start" : "end"}
              >
                <div className={styles.numWrap}>
                  <span className={styles.num} aria-hidden="true">
                    {stage.numeral}
                  </span>
                </div>
                <div className={styles.copy}>
                  <h3>
                    <span>{stage.index}</span>
                    {stage.title}
                  </h3>
                  <p>{stage.text}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
