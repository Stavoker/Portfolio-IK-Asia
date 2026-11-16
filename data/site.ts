export type SocialLink = {
  label: string;
  href: string;
};

export const site = {
  name: "Ivan Lisovenko",
  role: "UI/UX Designer",
  location: "—",
  availability: "—",
  languages: "—",
  email: "ivanlisovenko90@gmail.com",
  telegramUrl: "https://t.me/IKnyx",
  telegramLabel: "@IKnyx",
  year: 2026,
  intro:
    "A personal archive of interface work — systems, products, and visual structure.",
  bio: [
    "I design digital products with attention to structure, pace, and the small decisions that make an interface feel considered.",
    "This biography is a placeholder. Add your background, the work you want to be known for, and how you like to collaborate.",
  ],
  skills: [
    "Product design",
    "Interface design",
    "Design systems",
    "Prototyping",
    "User research",
  ],
  tools: ["Figma", "FigJam", "Photoshop", "Illustrator", "After Effects", "HTML / CSS"],
  strip: "An index of selected work, arranged by year.",
  contactLine:
    "Write to me and you will see that your ideas can be turned into reality.",
  socials: [
    { label: "Behance", href: "https://www.behance.net/a99bc876" },
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ivan-lisovenko-036564339/" },
  ] satisfies SocialLink[],
};
