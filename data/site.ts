export type SocialLink = {
  label: string;
  href: string;
};

export const site = {
  name: "Ivan Lisovenko",
  role: "UI/UX Designer & AI-assisted Product Designer",
  location: "Copenhagen, Denmark",
  availability: "Open to new projects",
  languages: "Ukrainian (Native)\nRussian (Fluent)\nEnglish (A2)",
  email: "ivanlisovenko90@gmail.com",
  telegramUrl: "https://t.me/IKnyx",
  telegramLabel: "@IKnyx",
  year: 2026,
  intro:
    "A personal archive of interface work — systems, products, and visual structure.",
  bio: [
    "I design digital products with attention to structure, pace, and the small decisions that make an interface feel considered.",
    "I work across websites, dashboards, and product interfaces — from concept to polished UI. Recently I’ve been actively combining traditional design craft with AI-assisted workflows to move faster without losing quality.",
  ],
  skills: [
    "Product design",
    "Interface design",
    "Design systems",
    "Prototyping",
    "Dashboard & data interfaces",
  ],
  tools: ["Figma", "Cursor", "WabFlow", "HTML / CSS"],
  strip: "An index of selected work, arranged by year.",
  contactLine:
    "Write to me and you will see that your ideas can be turned into reality.",
  socials: [
    { label: "Behance", href: "https://www.behance.net/a99bc876" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ivan-lisovenko-036564339/" },
  ] satisfies SocialLink[],
};
