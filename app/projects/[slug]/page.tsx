import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shot } from "@/components/Shot";
import { getProjectImages, type GalleryImage } from "@/data/project-images";
import {
  getAdjacentProjects,
  getProject,
  projectYear,
  projects,
  type FigureLayout,
  type Project,
} from "@/data/projects";
import styles from "./project.module.css";

type ProjectParams = {
  params: Promise<{ slug: string }>;
};

const CORNER_MOCKUPS: Record<string, { x: string; y: string }> = {
  "/images/projects/Yudaev's course/Yudaev's course 1.png": { x: "0%", y: "0%" },
  "/images/projects/Alara dashboard/Alara dashboard 3.png": { x: "0%", y: "0%" },
  "/images/projects/Future Tech/Future Tech 2.png": { x: "0%", y: "0%" },
  "/images/projects/Dark RP/Dark RP 2.png": { x: "0%", y: "0.1%" },
};

const IMAGE_PLACE: Record<string, string> = {
  "/images/projects/Behance/Behance 2.png": "bleed-bottom",
  "/images/projects/Alara dashboard/Alara dashboard 2.png": "flush-right",
  "/images/projects/Stream Vibe/Stream Vibe 2.png": "flush-right",
  "/images/projects/PayMore/PayMore 2.png": "fill",
  "/images/projects/PayMore/PayMore 3.png": "larger",
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectParams): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project" };
  }

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default function ProjectPage({ params }: ProjectParams) {
  return (
    <Suspense fallback={<ProjectFallback />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: ProjectParams) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);
  const images = await getProjectImages(project.slug, project.title);
  const year = projectYear(project);

  return (
    <main className={styles.page}>
      <article>
        <p className={styles.back}>
          <Link href="/#work">← All projects</Link>
        </p>
        <header className={styles.header}>
          <p className={styles.kicker}>
            {year} — {project.category}
          </p>
          <p className={styles.eyebrow}>{project.content.eyebrow}</p>
          <h1>{project.title}</h1>
        </header>
        <dl className={styles.meta}>
          <div>
            <dt>Client</dt>
            <dd>{project.client}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{year}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{project.content.role}</dd>
          </div>
        </dl>
        <div className={styles.flow}>
          {project.content.story.map((block, index) => {
            if (block.type === "copy") {
              return (
                <div key={`copy-${index}`} className={styles.copy}>
                  {block.title ? <h2>{block.title}</h2> : null}
                  {block.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              );
            }

            const shots = block.images
              .map((imageIndex) => images[imageIndex])
              .filter((image): image is GalleryImage => Boolean(image));

            if (shots.length === 0) return null;

            const corner = shots.some((image) => image.src in CORNER_MOCKUPS);

            return (
              <div
                key={shots.map((image) => image.src).join("|")}
                className={styles.stage}
                data-layout={block.layout}
                data-anchor={corner ? "corner" : undefined}
              >
                {shots.map((image, shotIndex) => (
                  <Shot
                    key={image.src}
                    delay={block.layout === "pair" ? shotIndex * 80 : 0}
                    align={CORNER_MOCKUPS[image.src]}
                    place={IMAGE_PLACE[image.src]}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes={frameSizes(block.layout)}
                      priority={index === 0}
                      className={styles.photo}
                    />
                  </Shot>
                ))}
              </div>
            );
          })}
        </div>
        <ProjectPager previous={previous} next={next} />
      </article>
    </main>
  );
}

function frameSizes(layout: FigureLayout) {
  switch (layout) {
    case "medium":
      return "(max-width: 720px) 78vw, 500px";
    case "narrow":
      return "(max-width: 720px) 62vw, 280px";
    case "pair":
      return "(max-width: 720px) 86vw, 340px";
    default:
      return "(max-width: 720px) 86vw, 640px";
  }
}

function ProjectPager({
  previous,
  next,
}: {
  previous?: Project;
  next?: Project;
}) {
  return (
    <nav className={styles.pager} aria-label="More projects">
      {previous ? (
        <Link href={`/projects/${previous.slug}`}>← {previous.title}</Link>
      ) : (
        <span />
      )}
      {next ? <Link href={`/projects/${next.slug}`}>{next.title} →</Link> : <span />}
    </nav>
  );
}

function ProjectFallback() {
  return (
    <main className={styles.page} aria-hidden="true">
      <div className={styles.fallback} />
    </main>
  );
}
