export type ProjectImage = {
  id: string;
  label: string;
  ratio: string;
  src?: string;
  objectPosition?: string;
};

export type ProjectType = "commercial" | "non-commercial";

export type FigureLayout = "wide" | "medium" | "narrow" | "pair";

export type StoryBlock =
  | { type: "figure"; layout: FigureLayout; images: number[] }
  | { type: "copy"; title?: string; paragraphs: string[] };

export type Project = {
  id: string;
  slug: string;
  title: string;
  year: number;
  yearLabel?: string;
  shortDescription: string;
  category: string;
  client: string;
  projectType: ProjectType;
  showOnHome: boolean;
  preview: ProjectImage;
  images: ProjectImage[];
  content: {
    eyebrow: string;
    summary: string;
    role: string;
    story: StoryBlock[];
  };
};

export const projects: Project[] = [
  {
    id: "yuliadevs-course",
    slug: "yuliadevs-course",
    title: "Yudaev's course",
    year: 2024,
    shortDescription:
      "A landing page concept for an NFT market, made during Artem Yudaev's UI/UX course.",
    category: "Education",
    client: "Non-commercial",
    projectType: "non-commercial",
    showOnHome: false,
    preview: {
      id: "yuliadevs-preview",
      label: "Project Preview",
      ratio: "16 / 10",
      src: "/images/projects/Yudaev's course/Yudaev's course 2.png",
      objectPosition: "bottom right",
    },
    images: [
      { id: "yuliadevs-1", label: "Project Preview", ratio: "16 / 10" },
      { id: "yuliadevs-2", label: "Image Placeholder", ratio: "4 / 5" },
      { id: "yuliadevs-3", label: "Image Placeholder", ratio: "1 / 1" },
    ],
    content: {
      eyebrow: "Poster for the NFT website featuring Yudaev's course — UI/UX design",
      summary:
        "A landing page concept for an NFT market, made during Artem Yudaev's UI/UX course.",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "This project was completed as part of a free course on UI/UX design taught by Artem Yudaev. The main task was to design the primary landing page for an NFT platform, focusing on strong first impression and clear communication of the product idea.",
            "The result is a bright and memorable concept that demonstrates skills in creating promotional landing pages, working with color, typography, and graphic accents. Special attention was given to visual hierarchy and the balance between expressive graphics and usability.",
            "The project reflects the ability to combine current digital culture trends with a user-friendly UI solution, while keeping the interface readable and focused on the main call to action.",
          ],
        },
        { type: "figure", layout: "medium", images: [0] },
      ],
    },
  },
  {
    id: "behance",
    slug: "behance",
    title: "Behance",
    year: 2024,
    shortDescription:
      "Four Behance studies from an internship: BLAME!, Akira, Sludge Life, and Trainspotting.",
    category: "Presentation",
    client: "Non-commercial",
    projectType: "non-commercial",
    showOnHome: false,
    preview: {
      id: "behance-preview",
      label: "Project Preview",
      ratio: "16 / 10",
      src: "/images/projects/Behance/Behance 1.png",
    },
    images: [
      { id: "behance-1", label: "Project Preview", ratio: "16 / 9" },
      { id: "behance-2", label: "Image Placeholder", ratio: "3 / 4" },
    ],
    content: {
      eyebrow: "Works created specifically for Behance — UI/UX design",
      summary:
        "Four Behance studies from an internship: BLAME!, Akira, Sludge Life, and Trainspotting.",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "wide", images: [0] },
        {
          type: "copy",
          paragraphs: [
            "This section contains four projects completed during my internship: BLAME!, Akira, Sludge Life, and Trainspotting.",
            "Each project was an experiment with different visual techniques and tools. I explored new approaches to composition, typography, and color, while practicing the ability to adapt my style to different themes and moods.",
            "These works are not commercial. They were created as a way to improve practical skills and expand the range of visual solutions in my portfolio. The main goal was not only to apply familiar techniques, but also to learn how to find independent and more personal design decisions.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
      ],
    },
  },
  {
    id: "coworking",
    slug: "coworking",
    title: "Coworking",
    year: 2024,
    yearLabel: "2024–2025",
    shortDescription:
      "A website concept for finding and booking coworking spaces in different cities.",
    category: "Space",
    client: "Non-commercial",
    projectType: "non-commercial",
    showOnHome: true,
    preview: {
      id: "coworking-preview",
      label: "Project Preview",
      ratio: "16 / 10",
      src: "/images/projects/Coworking/Coworking 1.png",
    },
    images: [
      { id: "coworking-1", label: "Project Preview", ratio: "16 / 9" },
      { id: "coworking-2", label: "Image Placeholder", ratio: "4 / 5" },
      { id: "coworking-3", label: "Image Placeholder", ratio: "1 / 1" },
    ],
    content: {
      eyebrow: "Platform for finding and booking coworking spaces — UI/UX design",
      summary:
        "A website concept for finding and booking coworking spaces in different cities.",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "medium", images: [0] },
        {
          type: "copy",
          paragraphs: [
            "This project is a website concept that helps users find and book coworking spaces in different cities. The main goal was to make the service as clear and convenient as possible: people should be able to quickly compare options by location, price, and conditions, and complete a booking without friction.",
            "The design focuses on a clean structure, intuitive navigation, and a clear visual hierarchy. Large photo cards, accent action buttons, and simplified information blocks help users understand the offer fast and feel confident in the service.",
          ],
        },
        { type: "figure", layout: "medium", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "The home page is built around immediate search. At the interface level I aimed for a balance between functionality and minimalism, so that the user never feels lost in secondary details. Special attention was paid to typography, color, and the usability of booking forms.",
            "This project allowed me to work more deeply with grids, forms, and real user scenarios, while building a more complete and “alive” product flow — from the first visit to the final booking confirmation.",
          ],
        },
        { type: "figure", layout: "medium", images: [2] },
      ],
    },
  },
  {
    id: "alara-dashboard",
    slug: "alara-dashboard",
    title: "Alara dashboard",
    year: 2025,
    shortDescription:
      "A client dashboard for Alara, an AI assistant at Fort Wise AI Solutions.",
    category: "Product",
    client: "Serenity Transfer Service Ltd.",
    projectType: "commercial",
    showOnHome: false,
    preview: {
      id: "alara-preview",
      label: "Project Preview",
      ratio: "16 / 9",
      src: "/images/projects/Alara dashboard/Alara dashboard 1.png",
    },
    images: [
      { id: "alara-1", label: "Project Preview", ratio: "16 / 9" },
      { id: "alara-2", label: "Image Placeholder", ratio: "16 / 10" },
      { id: "alara-3", label: "Image Placeholder", ratio: "1 / 1" },
    ],
    content: {
      eyebrow: "Dashboard for accelerated specialized AI — UI/UX design",
      summary: "A client dashboard for Alara, an AI assistant at Fort Wise AI Solutions.",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "wide", images: [0] },
        {
          type: "copy",
          paragraphs: [
            "I designed a dashboard for Alara, an AI assistant developed by Fort Wise AI Solutions. The panel is used by clients to manage orders, communicate with users through WhatsApp, Telegram, Instagram, Facebook and Viber, and transfer conversations to live operators when the AI cannot handle the request on its own.",
            "The main goal was to create a convenient and intuitive interface for different roles: clients, their teams, administrators, and operators. Each role has its own level of access, which keeps processes transparent and easier to manage.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "This was one of my first commercial projects. I worked on navigation logic, visual separation of information, and a minimal approach to presenting large amounts of data. It was important that the dashboard stayed easy to understand even with many active chats and orders running at the same time.",
            "As a result, the interface combines different work scenarios in one place — from receiving orders and messaging customers to monitoring team activity — while remaining functional and clear for everyday use.",
          ],
        },
        { type: "figure", layout: "medium", images: [2] },
      ],
    },
  },
  {
    id: "future-tech",
    slug: "future-tech",
    title: "Future Tech",
    year: 2025,
    shortDescription:
      "A concept interface for an AI platform, from research through final Figma layouts.",
    category: "Concept",
    client: "Non-commercial",
    projectType: "non-commercial",
    showOnHome: true,
    preview: {
      id: "future-tech-preview",
      label: "Project Preview",
      ratio: "16 / 9",
      src: "/images/projects/Future Tech/Future Tech 1.png",
    },
    images: [
      { id: "future-tech-1", label: "Project Preview", ratio: "16 / 9" },
      { id: "future-tech-2", label: "Image Placeholder", ratio: "16 / 10" },
      { id: "future-tech-3", label: "Image Placeholder", ratio: "3 / 4" },
    ],
    content: {
      eyebrow: "Dashboard for accelerated specialized AI — UI/UX design",
      summary:
        "A concept interface for an AI platform, from research through final Figma layouts.",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "wide", images: [0] },
        {
          type: "copy",
          paragraphs: [
            "I created this project as a concept for an AI platform interface. The core idea was to present complex artificial intelligence functions in a simple, understandable, and calm way.",
            "I went through the full design cycle — from research and structure to prototypes and final layouts in Figma. Special attention was given to modularity and a clean visual system that could grow over time without losing consistency.",
          ],
        },
        { type: "figure", layout: "medium", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "The project was treated as a research concept. I wanted to explore how an interface can reduce the feeling of complexity around AI tools and make advanced capabilities feel approachable. The focus stayed on clear hierarchy, convenient navigation, visual lightness, and understandable feedback.",
            "Through iterations I refined the user flows and made the product feel more intuitive. This work became a practical exercise in system thinking, modular design, and building scalable interface foundations.",
          ],
        },
        { type: "figure", layout: "narrow", images: [2] },
      ],
    },
  },
  {
    id: "stream-vibe",
    slug: "stream-vibe",
    title: "Stream Vibe",
    year: 2025,
    shortDescription:
      "A streaming platform concept with a simple path from search to watching.",
    category: "Product",
    client: "Non-commercial",
    projectType: "non-commercial",
    showOnHome: true,
    preview: {
      id: "stream-vibe-preview",
      label: "Project Preview",
      ratio: "3 / 4",
      src: "/images/projects/Stream Vibe/Stream Vibe 1.png",
    },
    images: [
      { id: "stream-vibe-1", label: "Project Preview", ratio: "16 / 10" },
      { id: "stream-vibe-2", label: "Image Placeholder", ratio: "3 / 4" },
      { id: "stream-vibe-3", label: "Image Placeholder", ratio: "1 / 1" },
    ],
    content: {
      eyebrow: "Dashboard for accelerated specialized AI — UI/UX design",
      summary: "A streaming platform concept with a simple path from search to watching.",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "wide", images: [0] },
        {
          type: "copy",
          paragraphs: [
            "Stream Vibe is a streaming platform concept with a modern and user-friendly interface. The main goal was to make searching and watching content as simple and intuitive as possible.",
            "I worked through the full process — from user research and wireframes to detailed prototypes and final UI in Figma. A modular component system was used to keep the design flexible and easy to scale.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "Strong attention was given to visual hierarchy, clear navigation, and feedback at every step of interaction. This helped reduce visual noise and made the platform feel more comfortable during longer use sessions.",
            "The project became practice in a more complete product approach: combining research, atomic design principles, and system thinking to build a coherent and modern streaming experience.",
          ],
        },
        { type: "figure", layout: "narrow", images: [2] },
      ],
    },
  },
  {
    id: "modern-wallet-app",
    slug: "modern-wallet-app",
    title: "Modern wallet app",
    year: 2025,
    shortDescription:
      "A finance concept that combines everyday banking with cryptocurrency.",
    category: "Mobile",
    client: "Non-commercial",
    projectType: "non-commercial",
    showOnHome: false,
    preview: {
      id: "wallet-preview",
      label: "Project Preview",
      ratio: "4 / 5",
      src: "/images/projects/Modern wallet app/Modern wallet app 1.png",
    },
    images: [
      { id: "wallet-1", label: "Project Preview", ratio: "4 / 5" },
      { id: "wallet-2", label: "Image Placeholder", ratio: "1 / 1" },
      { id: "wallet-3", label: "Image Placeholder", ratio: "16 / 10" },
    ],
    content: {
      eyebrow: "Dashboard for accelerated specialized AI — UI/UX design",
      summary: "A finance concept that combines everyday banking with cryptocurrency.",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "medium", images: [0] },
        {
          type: "copy",
          paragraphs: [
            "Modern Wallet App is a concept for a financial application that combines traditional banking features with cryptocurrency tools. Users can register accounts, manage cards, make transfers, track statistics, and use additional integrations.",
            "The main idea was to create a simple yet functional interface for managing money in one place. The product includes key flows such as phone registration, card linking, transfers (including Ethereum and IBAN), statistics, settings, and even light game-related integrations.",
          ],
        },
        { type: "figure", layout: "medium", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "In essence, the concept sits close to familiar fintech products, but with expanded options for working with crypto. During the design process I focused on keeping the interface understandable for a wide audience while still supporting more advanced actions.",
            "A modular system was built in Figma to support clear hierarchy, scalability, and a consistent modern visual language across the whole product.",
          ],
        },
        { type: "figure", layout: "medium", images: [2] },
      ],
    },
  },
  {
    id: "dark-rp",
    slug: "dark-rp",
    title: "Dark RP",
    year: 2026,
    shortDescription: "Garry’s Mod server statistics platform",
    category: "Product / Dashboard",
    client: "Commercial",
    projectType: "commercial",
    showOnHome: true,
    preview: {
      id: "dark-rp-preview",
      label: "Project Preview",
      ratio: "16 / 10",
      src: "/images/projects/Dark RP/Dark RP 1.png",
    },
    images: [
      { id: "dark-rp-1", label: "Project Preview", ratio: "16 / 10" },
      { id: "dark-rp-2", label: "Image Placeholder", ratio: "16 / 9" },
      { id: "dark-rp-3", label: "Image Placeholder", ratio: "2 / 1" },
    ],
    content: {
      eyebrow: "Garry’s Mod server statistics platform — Product / Dashboard",
      summary: "Garry’s Mod server statistics platform",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "wide", images: [0] },
        {
          type: "copy",
          paragraphs: [
            "I redesigned the user ecosystem for a Garry’s Mod server statistics platform from the ground up. Profiles, moderation tools, and the in-game store had grown into separate, hard-to-scan screens. The new system brings them together in one dark interface, with a fixed sidebar and a clear split between identity, stats, and actions.",
            "The player profile sits at the center of the product. A banner and avatar are placed above Steam identity, rank, and gang information, while time played, join date, and total bans are shown as a simple readable list. Recent bans stay on the same screen, so staff can evaluate an account without opening another page.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "The bans library is the heaviest screen in the product. Every row needs to show the player, the admin, the length, the reason, and the current status. Because the list can be long, spacing and a repeated row structure become more important than decoration. A colored edge separates permanent bans from timed ones, and search sits above the table so a name or Steam ID can be found quickly.",
          ],
        },
        { type: "figure", layout: "wide", images: [2] },
        {
          type: "copy",
          paragraphs: [
            "The store forms the other half of the platform. Buy Tokens keeps Steam ID, receipt email, token amount, and total cost in one focused form, with PayPal as the primary action. Recent payments remain visible next to the form so a purchase is never separated from account history. The same visual system continues into Shelves, the library of server guides, where cards group roleplay, gangs, weapons, and staff documentation.",
          ],
        },
      ],
    },
  },
  {
    id: "hoplite",
    slug: "hoplite",
    title: "Hoplite",
    year: 2026,
    shortDescription: "Live debate & audience voting platform",
    category: "Platform",
    client: "Commercial",
    projectType: "commercial",
    showOnHome: true,
    preview: {
      id: "hoplite-preview",
      label: "Project Preview",
      ratio: "2 / 1",
      src: "/images/projects/Hoplite/Hoplite 1.png",
    },
    images: [
      { id: "hoplite-1", label: "Project Preview", ratio: "2 / 1" },
      { id: "hoplite-2", label: "Image Placeholder", ratio: "3 / 2" },
    ],
    content: {
      eyebrow: "Live debate & audience voting platform — Platform",
      summary: "Live debate & audience voting platform",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "wide", images: [0] },
        {
          type: "copy",
          paragraphs: [
            "I redesigned Hoplite, a platform built for live debate and real-time audience interaction. The product needed to solve two tasks at once: clearly explain the idea to new anchors, and give viewers a simple way to follow a live panel and support a side.",
            "The landing page is designed as a direct pitch. A large headline, three short arguments, and a verified-anchor count sit on one screen, with a single clear path to apply. The typography is editorial and the layout stays sparse, so the offer remains readable before any product interface appears.",
            "The live view is where the concept becomes a working tool. Two anchors are placed side by side, each with a running total of audience support, a send action, and a simple set of reactions. Viewer and anchor see the same panel, which keeps the debate and the voting experience in one shared space.",
            "The redesign focused on clarity, speed of understanding, and reducing unnecessary complexity around live interaction.",
          ],
        },
        { type: "figure", layout: "medium", images: [1] },
      ],
    },
  },
  {
    id: "paymore",
    slug: "paymore",
    title: "PayMore",
    year: 2026,
    yearLabel: "2025–2026",
    shortDescription: "Device trade-in & internal CRM system",
    category: "Product + Marketing",
    client: "Commercial",
    projectType: "commercial",
    showOnHome: true,
    preview: {
      id: "paymore-preview",
      label: "Project Preview",
      ratio: "3 / 4",
      src: "/images/projects/PayMore/PayMore 1.png",
    },
    images: [
      { id: "paymore-1", label: "Project Preview", ratio: "3 / 4" },
      { id: "paymore-2", label: "Image Placeholder", ratio: "16 / 10" },
      { id: "paymore-3", label: "Image Placeholder", ratio: "4 / 5" },
    ],
    content: {
      eyebrow: "Device trade-in & internal CRM system — Product + Marketing",
      summary: "Device trade-in & internal CRM system",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "medium", images: [0] },
        {
          type: "copy",
          paragraphs: [
            "PayMore is a device trade-in business, and the work covered both the public website and the internal tools behind it. I designed the Free-Quote CRM used by staff to appraise devices, account for repair costs, and set buyback and resale prices. The same project included the customer-facing site, from the first visit through the full trade-in path.",
            "The public side had to communicate the offer as clearly as the CRM calculates it. The Toronto launch materials lead with the ability to sell a console or device for cash, while keeping the store, the team, and the next step visible on the first screen.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "The website is organized around what people actually bring in. Categories cover phones, tablets, consoles, audio, and accessories, each with a direct route into the available items. Navigation is split between Trade and Buy so visitors immediately understand which path they are on.",
            "Alongside the site, I also designed the promotional set: posters for wearables and iPads, a store card for the Yonge Street location, and a wide banner for the electronics counter. They reuse the same green, type, and product photography so the ads and the website feel like one consistent brand.",
          ],
        },
        { type: "figure", layout: "medium", images: [2] },
      ],
    },
  },
  {
    id: "ddc",
    slug: "ddc",
    title: "DDC",
    year: 2026,
    shortDescription: "Medical clinic website",
    category: "Corporate Website",
    client: "Commercial",
    projectType: "commercial",
    showOnHome: true,
    preview: {
      id: "ddc-preview",
      label: "Project Preview",
      ratio: "16 / 9",
      src: "/images/projects/DDC/DDC 1.png",
    },
    images: [
      { id: "ddc-1", label: "Project Preview", ratio: "16 / 9" },
      { id: "ddc-2", label: "Image Placeholder", ratio: "16 / 9" },
      { id: "ddc-3", label: "Image Placeholder", ratio: "16 / 9" },
    ],
    content: {
      eyebrow: "Medical clinic website — Corporate Website",
      summary: "Medical clinic website",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "wide", images: [0] },
        {
          type: "copy",
          paragraphs: [
            "DDC is a website designed from scratch for Dzyuba Dental Clinic. The clinic needed a full public presence: homepage, consultation booking, price list, doctor profiles, and a page about the clinic. The first screen had to establish trust and offer a clear booking action before anything else.",
            "The homepage opens on the treatment room and the team, with the clinic name and a single primary button to book a consultation. Navigation stays in a dark bar with the main paths — services, prices, doctors, and contact — available from every page.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "Below the hero, the site explains how the clinic works through four short points: precision, a transparent treatment plan, the quality of the result, and patient care. Each point is presented as a small circle with an icon, placed over a photograph of the clinic, so the values stay connected to the real space.",
            "The doctors page continues the same calm tone. Portraits, names, and roles are arranged clearly, with a short note about the team and a path to the full list. The overall goal was a trustworthy structure: enough information to choose a doctor, and a booking flow that remains easy to find at any moment.",
          ],
        },
        { type: "figure", layout: "wide", images: [2] },
      ],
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

export function projectYear(project: Project) {
  return project.yearLabel ?? String(project.year);
}
