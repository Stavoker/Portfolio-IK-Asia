import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import {
  formatProjectType,
  getAdjacentProjects,
  getProject,
  projects,
  type Project,
} from "@/data/projects";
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

  return (
    <main className={styles.page}>
      <article>
        <p className={styles.back}>
          <Link href="/#work">← All projects</Link>
        </p>
        <header className={styles.header}>
          <p className={styles.kicker}>
            {project.year} — {project.category}
          </p>
          <h1>{project.title}</h1>
          <p className={styles.summary}>{project.shortDescription}</p>
        </header>
        <dl className={styles.meta}>
          <div>
            <dt>Client</dt>
            <dd>{project.client}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>{formatProjectType(project.projectType)}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{project.content.role}</dd>
          </div>
        </dl>
        <ImagePlaceholder
          label={project.preview.label}
          ratio={project.preview.ratio}
          src={project.preview.src}
          alt={`${project.title} preview`}
          tone="mid"
        />
        <p className={styles.note}>{project.content.summary}</p>
        <p className={styles.pending}>Case study in progress.</p>
        <div className={styles.gallery}>
          {project.images.map((image) => (
            <ImagePlaceholder
              key={image.id}
              label={image.label}
              ratio={image.ratio}
              src={image.src}
              alt={`${project.title} — ${image.label}`}
            />
          ))}
        </div>
        <ProjectPager previous={previous} next={next} />
      </article>
    </main>
  );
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
