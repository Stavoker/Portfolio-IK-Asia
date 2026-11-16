export type ProjectImage = {
  id: string;
  label: string;
  ratio: string;
  src?: string;
};

export type ProjectType = "commercial" | "non-commercial";

export type Project = {
  id: string;
  slug: string;
  title: string;
  year: number;
  shortDescription: string;
  category: string;
  client: string;
  projectType: ProjectType;
  showOnHome: boolean;
  preview: ProjectImage;
  images: ProjectImage[];
  content: {
    summary: string;
    role: string;
  };
};

export const projects: Project[] = [
  {
    id: "yuliadevs-course",
    slug: "yuliadevs-course",
    title: "Yuliadev's Course",
    year: 2024,
    shortDescription:
      "An educational interface for a design course. Placeholder summary.",
    category: "Education",
    client: "—",
    projectType: "non-commercial",
    showOnHome: false,
    preview: {
      id: "yuliadevs-preview",
      label: "Project Preview",
      ratio: "16 / 10",
    },
    images: [
      { id: "yuliadevs-1", label: "Project Preview", ratio: "16 / 10" },
      { id: "yuliadevs-2", label: "Image Placeholder", ratio: "4 / 5" },
      { id: "yuliadevs-3", label: "Image Placeholder", ratio: "1 / 1" },
    ],
    content: {
      summary:
        "Placeholder case study. Describe the course product, the people it teaches, and the interface decisions.",
      role: "UI/UX Designer",
    },
  },
  {
    id: "behance",
    slug: "behance",
    title: "Behance",
    year: 2024,
    shortDescription:
      "A Behance presentation of selected interface work. Placeholder summary.",
    category: "Presentation",
    client: "—",
    projectType: "non-commercial",
    showOnHome: false,
    preview: {
      id: "behance-preview",
      label: "Project Preview",
      ratio: "16 / 10",
    },
    images: [
      { id: "behance-1", label: "Project Preview", ratio: "16 / 9" },
      { id: "behance-2", label: "Image Placeholder", ratio: "3 / 4" },
      { id: "behance-3", label: "Image Placeholder", ratio: "16 / 10" },
    ],
    content: {
      summary:
        "Placeholder case study. Describe how the presentation is structured and what the series is about.",
      role: "UI/UX Designer",
    },
  },
  {
    id: "coworking",
    slug: "coworking",
    title: "Coworking",
    year: 2024,
    shortDescription:
      "A digital experience for a coworking space. Placeholder summary.",
    category: "Space",
    client: "—",
    projectType: "commercial",
    showOnHome: true,
    preview: {
      id: "coworking-preview",
      label: "Project Preview",
      ratio: "16 / 10",
    },
    images: [
      { id: "coworking-1", label: "Project Preview", ratio: "16 / 9" },
      { id: "coworking-2", label: "Image Placeholder", ratio: "4 / 5" },
      { id: "coworking-3", label: "Image Placeholder", ratio: "1 / 1" },
    ],
    content: {
      summary:
        "Placeholder case study. Describe the space, the audience, and the product that was designed for it.",
      role: "UI/UX Designer",
    },
  },
  {
    id: "alara-dashboard",
    slug: "alara-dashboard",
    title: "Alara Dashboard",
    year: 2025,
    shortDescription:
      "A product dashboard for monitoring and daily operations. Placeholder summary.",
    category: "Product",
    client: "—",
    projectType: "commercial",
    showOnHome: false,
    preview: {
      id: "alara-preview",
      label: "Project Preview",
      ratio: "16 / 9",
    },
    images: [
      { id: "alara-1", label: "Project Preview", ratio: "16 / 9" },
      { id: "alara-2", label: "Image Placeholder", ratio: "16 / 10" },
      { id: "alara-3", label: "Image Placeholder", ratio: "1 / 1" },
    ],
    content: {
      summary:
        "Placeholder case study. Describe the dashboard, its users, and the information it organises.",
      role: "UI/UX Designer",
    },
  },
  {
    id: "future-tech",
    slug: "future-tech",
    title: "Future Tech",
    year: 2025,
    shortDescription:
      "A concept platform for presenting artificial intelligence with clarity. Placeholder summary.",
    category: "Concept",
    client: "—",
    projectType: "non-commercial",
    showOnHome: true,
    preview: {
      id: "future-tech-preview",
      label: "Project Preview",
      ratio: "16 / 9",
    },
    images: [
      { id: "future-tech-1", label: "Project Preview", ratio: "16 / 9" },
      { id: "future-tech-2", label: "Image Placeholder", ratio: "16 / 10" },
      { id: "future-tech-3", label: "Image Placeholder", ratio: "3 / 4" },
    ],
    content: {
      summary:
        "Placeholder case study. Describe the concept, the interface system, and what the prototype explores.",
      role: "UI/UX Designer",
    },
  },
  {
    id: "stream-vibe",
    slug: "stream-vibe",
    title: "Stream Vibe",
    year: 2025,
    shortDescription: "A streaming product interface. Placeholder summary.",
    category: "Product",
    client: "—",
    projectType: "non-commercial",
    showOnHome: true,
    preview: {
      id: "stream-vibe-preview",
      label: "Project Preview",
      ratio: "3 / 4",
    },
    images: [
      { id: "stream-vibe-1", label: "Project Preview", ratio: "16 / 10" },
      { id: "stream-vibe-2", label: "Image Placeholder", ratio: "3 / 4" },
      { id: "stream-vibe-3", label: "Image Placeholder", ratio: "1 / 1" },
    ],
    content: {
      summary:
        "Placeholder case study. Describe the streaming product, its catalogue, and the viewing experience.",
      role: "UI/UX Designer",
    },
  },
  {
    id: "modern-wallet-app",
    slug: "modern-wallet-app",
    title: "Modern Wallet App",
    year: 2025,
    shortDescription: "A mobile wallet for everyday payments. Placeholder summary.",
    category: "Mobile",
    client: "—",
    projectType: "commercial",
    showOnHome: false,
    preview: {
      id: "wallet-preview",
      label: "Project Preview",
      ratio: "4 / 5",
    },
    images: [
      { id: "wallet-1", label: "Project Preview", ratio: "4 / 5" },
      { id: "wallet-2", label: "Image Placeholder", ratio: "1 / 1" },
      { id: "wallet-3", label: "Image Placeholder", ratio: "16 / 10" },
    ],
    content: {
      summary:
        "Placeholder case study. Describe the wallet, the payment flows, and the mobile interface.",
      role: "UI/UX Designer",
    },
  },
];

export function groupProjectsByYear(list: Project[] = projects) {
  const groups = new Map<number, Project[]>();

  for (const project of list) {
    const current = groups.get(project.year);
    if (current) {
      current.push(project);
    } else {
      groups.set(project.year, [project]);
    }
  }

  return Array.from(groups.entries()).sort((a, b) => a[0] - b[0]);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);

  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index >= 0 ? projects[index + 1] : undefined,
  };
}

export function formatProjectType(type: ProjectType) {
  return type === "commercial" ? "Commercial" : "Non-commercial";
}

export function getYearSpan(list: Project[] = projects) {
  if (list.length === 0) return "";
  const years = [...new Set(list.map((project) => project.year))].sort(
    (a, b) => a - b,
  );
  const first = years[0];
  const last = years[years.length - 1];
  return first === last ? String(first) : `${first} — ${last}`;
}
