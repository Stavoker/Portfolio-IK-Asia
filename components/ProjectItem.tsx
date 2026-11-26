import Link from "next/link";
import type { Project } from "@/data/projects";
import styles from "./ProjectItem.module.css";

type ProjectItemProps = {
  project: Project;
  index: number;
};

export function ProjectItem({ project, index }: ProjectItemProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link href={`/projects/${project.slug}`} className={styles.item}>
      <span className={styles.index}>{number}</span>
      <span className={styles.copy}>
        <span className={styles.title}>{project.title}</span>
        <span className={styles.category}>{project.category}</span>
      </span>
      <span className={styles.indicator} aria-hidden="true">
        <span className={styles.dot} />
        <span className={styles.arrow}>↗</span>
      </span>
    </Link>
  );
}
