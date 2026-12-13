import Image from "next/image";
import { groupProjectsByYear, projects, type Project } from "@/data/projects";
import { IMAGE_QUALITY } from "@/lib/image";
import { ProjectItem } from "./ProjectItem";
import { Reveal } from "./Reveal";
import styles from "./Projects.module.css";

const R5_SITE = "https://r5studio.tech/index.html";

export function Projects() {
  const groups = groupProjectsByYear();
  const count = String(projects.length).padStart(2, "0");
  let running = 0;
  const numbered = groups.map(([year, items]) => {
    const start = running;
    running += items.length;
    return { year, items, start };
  });

  return (
    <section className={styles.work} id="work" aria-labelledby="work-title">
      <header className={styles.intro}>
        <div>
          <p className={styles.kicker}>
            <span>02</span> — Selected projects
          </p>
          <h2 id="work-title">
            Selected
            <span>projects</span>
          </h2>
        </div>
        <p className={styles.count}>{count} works</p>
      </header>
      <div className={styles.groups}>
        {numbered.map(({ year, items, start }, groupIndex) => (
          <div key={year}>
            <Reveal>
              <ProjectYear
                year={year}
                items={items}
                start={start}
                side={groupIndex % 2 === 0 ? "start" : "end"}
              />
            </Reveal>
            {groupIndex < numbered.length - 1 ? (
              <div className={styles.bridge} aria-hidden="true" />
            ) : null}
          </div>
        ))}
      </div>
      <div className={styles.bridge} aria-hidden="true" />
      <Reveal>
        <R5Studio />
      </Reveal>
    </section>
  );
}

function ProjectYear({
  year,
  items,
  start,
  side,
}: {
  year: number;
  items: Project[];
  start: number;
  side: "start" | "end";
}) {
  return (
    <article className={styles.group} data-side={side}>
      <div className={styles.fabric} aria-hidden="true" />
      <div className={styles.sheet}>
        <div className={styles.listCol}>
          <p className={styles.year}>
            <span>Year</span>
            <strong>{year}</strong>
          </p>
          <ol className={styles.list}>
            {items.map((project, index) => (
              <li key={project.id} className={styles.entry}>
                <ProjectItem project={project} index={start + index} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
}

function R5Studio() {
  return (
    <article className={styles.group} data-side="end">
      <div className={styles.fabric} aria-hidden="true" />
      <div className={styles.sheet}>
        <div className={styles.studio}>
          <h3 className={styles.studioTitle}>
            <Image
              src="/images/projects/R5 Studio Logo.png"
              alt="R5 Studio"
              width={5586}
              height={1092}
              quality={IMAGE_QUALITY}
              sizes="(max-width: 800px) 100vw, 16.5rem"
              className={styles.logo}
            />
          </h3>
          <p className={styles.studioRole}>Co-founded design studio</p>
          <p className={styles.studioText}>
            Together with my colleague we founded R5 Studio — a design studio focused
            on modern digital products and thoughtful interfaces.
          </p>
          <a
            className={styles.visit}
            href={R5_SITE}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit website
            <span aria-hidden="true">→</span>
            <span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
