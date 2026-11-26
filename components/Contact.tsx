import { site } from "@/data/site";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { Reveal } from "./Reveal";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section className={styles.contact} id="contact" aria-labelledby="contact-title">
      <div className={styles.layout}>
        <Reveal>
          <div className={styles.gallery}>
            <div className={styles.paper}>
              <ImagePlaceholder
                label="Profile Photo"
                ratio="3 / 4"
                tone="mid"
                src="/images/projects/photo_2.jpg"
                alt={site.name}
              />
            </div>
            <span className={styles.clip} aria-hidden="true" />
          </div>
        </Reveal>
        <Reveal>
          <div className={styles.copy}>
            <p className={styles.kicker}>
              <span>04</span> — Contact
            </p>
            <h2 id="contact-title">{site.contactLine}</h2>
            <a
              className={styles.telegram}
              href={site.telegramUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <strong>Telegram</strong>
                <small>{site.telegramLabel}</small>
              </span>
              <span className={styles.go} aria-hidden="true">
                ↗
              </span>
            </a>
            <a className={styles.email} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <ul className={styles.socials}>
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles.arrow} aria-hidden="true">
              ←
            </p>
          </div>
        </Reveal>
      </div>
      <footer className={styles.footer}>
        <p>
          © {site.year} {site.name}
        </p>
        <p>{site.role}</p>
        <nav aria-label="Footer">
          <a href={site.telegramUrl} target="_blank" rel="noreferrer">
            Telegram
          </a>
          <a href={`mailto:${site.email}`}>Email</a>
          {site.socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          ))}
        </nav>
      </footer>
    </section>
  );
}
