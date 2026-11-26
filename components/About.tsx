import { site } from "@/data/site";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { Reveal } from "./Reveal";
import styles from "./About.module.css";

const facts = [
  { label: "Role", value: site.role },
  { label: "Based in", value: site.location },
  { label: "Availability", value: site.availability },
  { label: "Languages", value: site.languages },
];

export function About() {
  return (
    <section className={styles.about} id="about" aria-labelledby="about-title">
      <Reveal>
        <div className={styles.heading}>
          <p className={styles.kicker}>
            <span>01</span> — About me
          </p>
          <h2 id="about-title">About me</h2>
        </div>
      </Reveal>
      <Reveal>
        <div className={styles.grid}>
          <figure className={styles.portrait}>
            <ImagePlaceholder
              label="Profile Photo"
              ratio="3 / 4"
              tone="mid"
              src="/images/projects/photo_1.jpg"
              alt={site.name}
            />
            <figcaption>{site.name}</figcaption>
          </figure>
          <div className={styles.copy}>
            <p className={styles.lead}>{site.bio[0]}</p>
            <p className={styles.body}>{site.bio[1]}</p>
            <dl className={styles.facts}>
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>
                    {fact.value.split("\n").map((line, index) => (
                      <span key={line}>
                        {index > 0 ? <br /> : null}
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
            </dl>
          </div>
          <aside className={styles.rail} aria-label="Skills and tools">
            <div>
              <h3>Skills</h3>
              <ul>
                {site.skills.map((skill, index) => (
                  <li key={skill}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Tools</h3>
              <ul>
                {site.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Reveal>
    </section>
  );
}
