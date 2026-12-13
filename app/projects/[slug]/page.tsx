import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectImages, type GalleryImage } from "@/data/project-images";
import {
  getAdjacentProjects,
  getProject,
  projectYear,
  projects,
  type Project,
} from "@/data/projects";
import { IMAGE_QUALITY } from "@/lib/image";
import styles from "./project.module.css";

type ProjectParams = {
  params: Promise<{ slug: string }>;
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

            return (
              <div key={shots.map((image) => image.src).join("|")} className={styles.stage}>
                {shots.map((image) => (
                  <div key={image.src} className={styles.shot}>
                    <img
                      src="/images/projects/fon-bg.webp"
                      alt=""
                      className={styles.photoBg}
                    />
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      quality={IMAGE_QUALITY}
                      sizes="100vw"
                      priority={index === 0}
                      className={`${styles.photo} ${photoPlacement(image.src)}`}
                    />
                  </div>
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

function photoPlacement(src: string) {
  const file = src.split("/").pop() ?? "";

  if (file === "Behance 2.png" || file === "PayMore 2.png") {
    return styles.photoFull;
  }

  if (file === "PayMore 3.png") {
    return styles.photoGrow;
  }

  if (file === "Future Tech 2.png") {
    return `${styles.photoRightLow} ${styles.photoGrow10}`;
  }

  if (file === "Stream Vibe 2.png") {
    return styles.photoRightLow;
  }

  if (file === "Alara dashboard 3.png") {
    return `${styles.photoRight} ${styles.photoGrow10}`;
  }

  if (
    file === "Yudaev's course 2.png" ||
    file === "Alara dashboard 2.png" ||
    file === "DDC 2.png"
  ) {
    return styles.photoRight;
  }

  return "";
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
