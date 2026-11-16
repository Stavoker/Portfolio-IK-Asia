"use client";

import Link from "next/link";
import { useState } from "react";
import { groupProjectsByYear, projects, type Project } from "@/data/projects";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { ProjectItem } from "./ProjectItem";
import { Reveal } from "./Reveal";
import styles from "./Projects.module.css";

const hoverCopy: Record<string, string> = {
  "yuliadevs-course":
    "Educational platform design focused on structured learning experience.",
  behance: "Presentation and case study design for creative portfolio.",
  coworking: "Website design for searching and booking coworking spaces.",
  "alara-dashboard": "Product dashboard interface with clear data hierarchy.",
  "future-tech": "Concept design exploring future technology interfaces.",
  "stream-vibe": "Mobile streaming experience with modern visual language.",
  "modern-wallet-app": "Mobile wallet application focused on clarity and speed.",
};

export function Projects() {
  const groups = groupProjectsByYear();
  const count = String(projects.length).padStart(2, "0");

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
        {groups.map(([year, items], groupIndex) => (
          <div key={year}>
            <Reveal>
              <ProjectYear
                year={year}
                items={items}
                side={groupIndex % 2 === 0 ? "start" : "end"}
              />
            </Reveal>
            {groupIndex < groups.length - 1 ? (
              <div className={styles.bridge} aria-hidden="true" />
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectYear({
  year,
  items,
  side,
}: {
  year: number;
  items: Project[];
  side: "start" | "end";
}) {
  const resting = items.find((project) => project.showOnHome) ?? items[0];
  const [activeId, setActiveId] = useState<string | null>(null);
  const shownId = activeId ?? resting?.id;

  return (
    <article className={styles.group} data-side={side}>
      <div className={styles.fabric} aria-hidden="true" />
      <div className={styles.sheet}>
        <div className={styles.listCol}>
          <p className={styles.year}>
            <span>Year</span>
            <strong>{year}</strong>
          </p>
          <ol
            className={styles.list}
            onMouseLeave={() => setActiveId(null)}
            onBlur={(event) => {
              const next = event.relatedTarget;
              if (!(next instanceof Node) || !event.currentTarget.contains(next)) {
                setActiveId(null);
              }
            }}
          >
            {items.map((project, index) => {
              const shown = project.id === shownId;

              return (
                <li
                  key={project.id}
                  className={styles.entry}
                  onMouseEnter={() => setActiveId(project.id)}
                >
                  <ProjectItem
                    project={project}
                    index={index}
                    active={activeId === project.id}
                    onHover={() => setActiveId(project.id)}
                  />
                  {shown ? (
                    <div className={styles.previewSlot}>
                      <p className={styles.previewCopy}>{hoverCopy[project.slug]}</p>
                      <Link
                        href={`/projects/${project.slug}`}
                        className={styles.previewLink}
                      >
                        <ImagePlaceholder
                          key={project.id}
                          label="Project Preview"
                          ratio="16 / 10"
                          src={project.preview.src}
                          alt={`${project.title} preview`}
                          tone="light"
                        />
                        <span className={styles.caption}>{project.title}</span>
                      </Link>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </article>
  );
}
