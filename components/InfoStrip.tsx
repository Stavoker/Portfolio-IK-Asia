import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import styles from "./InfoStrip.module.css";

export function InfoStrip() {
  return (
    <aside className={styles.strip} aria-label="Section note">
      <Reveal>
        <div className={styles.tape}>
          <span>Note</span>
          <p>{site.strip}</p>
        </div>
      </Reveal>
    </aside>
  );
}
