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
          title: "Project: NFT Market — landing page concept",
          paragraphs: [
            "This project was completed as part of a free course on UI/UX design taught by Artem Yudaev. The task was to create the main landing page for an NFT platform.",
            "The result is a bright and memorable concept that demonstrates skills in creating promotional landing pages, working with color, typography, and graphic accents. The project reflects the ability to combine digital culture trends with a user-friendly UI solution.",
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
      { id: "behance-3", label: "Image Placeholder", ratio: "16 / 10" },
    ],
    content: {
      eyebrow: "Works created specifically for Behance — UI/UX design",
      summary:
        "Four Behance studies from an internship: BLAME!, Akira, Sludge Life, and Trainspotting.",
      role: "UI/UX Designer",
      story: [
        { type: "figure", layout: "pair", images: [0, 1] },
        {
          type: "copy",
          paragraphs: [
            "This section contains four projects that I completed during my internship: BLAME!, Akira, Sludge Life, and Trainspotting.",
            "Each project was an experiment for me with different visual techniques and tools. I tried new approaches to composition, typography, and color, and practiced adapting my style to different themes.",
            "These projects are not commercial — I used them as a way to improve my skills and expand my portfolio. It was important for me not only to repeat familiar techniques, but also to learn to find my own solutions.",
          ],
        },
        { type: "figure", layout: "wide", images: [2] },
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
            "This project is a website concept that helps users find and book coworking spaces in different cities. My goal was to make the service as user-friendly as possible: to enable people to quickly compare options based on location, price, and conditions, and book a space right away. In the process, I focused on a clean interface structure, intuitive navigation, and a clear visual hierarchy.",
            "In the design, I emphasized minimalism and easy presentation of information: large cards with photos, accent buttons for actions. It was important to create a sense of transparency and trust, so I paid special attention to typography, color scheme, and the convenience of booking forms.",
          ],
        },
        { type: "figure", layout: "medium", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "The coworking space booking website is a project that offers a complete user experience from the home page to the completion of the booking. I started with an analysis: what is important to people when choosing a workspace? Photos, price, location, and ease of booking. These ideas formed the basis of the interface.",
            "The home page is designed to offer a search function right away. At the UI level, I tried to strike a balance between functionality and minimalism so that the user would not get lost in the details.",
            "This project allowed me to work more deeply with grids, typography, and forms, as well as try my hand at creating a more “lively” user scenario.",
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
            "I developed a dashboard for Alara, an AI assistant at Fort Wise AI Solutions. The panel is used by clients to manage orders, communicate with users via WhatsApp, Telegram, Instagram, Facebook, and Viber, and transfer conversations to live operators if the AI can't handle them.",
            "The main goal is to create a convenient and intuitive interface for different roles: clients, their teams, administrators, and operators.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "One of my first commercial projects was a dashboard for Alara, an AI assistant developed by Fort Wise AI Solutions. The panel was created so that customers could manage orders, interact with their users via popular messengers (WhatsApp, Telegram, Instagram, Facebook, Viber), and connect live operators when the AI couldn't handle a request.",
            "The main goal of the development was to combine different work scenarios in a single interface: from receiving orders and communicating with customers to monitoring the team's actions. To do this, a system of roles and access rights was built — customers, their employees, and system administrators have different levels of capabilities, which ensures transparency and simplifies the organization of processes.",
            "My job was to create the dashboard interface. I thought through the navigation logic, visual separation of information, and emphasis on minimalism in data presentation. It was important that the panel remained easy to understand, but at the same time allowed quick navigation even with a large number of active chats and orders. As a result, the dashboard turned out to be functional, yet intuitive for end users.",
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
            "I created this project as a concept to develop an interface for an AI platform. The main idea was to create an interface for an AI platform where complex artificial intelligence functions are presented in a simple and understandable way.",
            "I worked through the entire design cycle — from research and prototypes to final layouts in Figma, paying attention to modularity and a clean visual system.",
          ],
        },
        { type: "figure", layout: "medium", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "The project was conceived as a research concept, where I wanted to focus on how the interface could simplify working with artificial intelligence technologies. I saw it as an opportunity to test my ideas and refine my approach to creating modern, user-friendly, and scalable solutions.",
            "In the process, I went through the entire cycle: from analyzing user scenarios and building the structure to prototyping and creating the final layouts in Figma. I paid special attention to the modular design system so that the interface would remain cohesive and could be developed further.",
            "The main focus was on combining advanced AI capabilities with ease of use: clear hierarchy, convenient navigation, visual lightness, and understandable feedback. Through iterations and refinements, I was able to build smoother user flows and make the interface intuitive.",
            "This project became a platform for me to experiment and hone my practical skills, as well as allowing me to explore the topic of system and modular design in greater depth.",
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
            "Stream Vibe is a streaming platform concept with a modern and user-friendly interface. The main idea was to make searching and viewing content as simple and intuitive as possible.",
            "I worked through the entire process — from user research and prototypes to the final design in Figma, using a modular component system for flexibility and scalability.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "During the project, I went through the entire UI/UX design cycle: from researching user scenarios and creating wireframes to highly detailed prototypes. In Figma, I put together a modular design system that ensured a consistent style and made it easy to scale the interface.",
            "I paid special attention to visual hierarchy, clear navigation, and feedback at every step of the interaction. This helped reduce “noise” in the interface and made the platform more comfortable to use.",
            "The project became a practice in a comprehensive approach to design for me: combining user research, atomic design, and systems thinking allowed me to build a holistic and modern product concept.",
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
            "Modern Wallet App is a concept for a modern financial application that combines traditional banking and cryptocurrency. Here you can register accounts, manage cards, make transfers, track statistics, and use integrations with games and other services.",
            "I worked on creating a user-friendly interface with an emphasis on simplicity, security, and quick access to key features.",
          ],
        },
        { type: "figure", layout: "medium", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "Modern Wallet App is a concept for a new generation of financial applications that combines the capabilities of banking services and cryptocurrencies. The main idea was to create a simple yet functional interface for managing finances in one place.",
            "The app includes key features: registration via phone, card linking and removal, transfers (including Ethereum and IBAN), statistics tracking, account settings, and even game integration. In essence, it is similar to PayPal, but with advanced options for working with cryptocurrency.",
            "During the development process, I focused on ensuring that the interface remained intuitive and understandable for a wide range of users. I developed a modular system in Figma, which allowed me to build a clear visual hierarchy, ensure scalability, and maintain a modern style.",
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
      { id: "dark-rp-4", label: "Image Placeholder", ratio: "4 / 3" },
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
            "I redesigned the user ecosystem for a Garry’s Mod server statistics platform from the ground up. Profiles, moderation tools, and the in-game store had grown into separate, hard-to-scan screens. The new system keeps them in one dark interface, with a fixed sidebar and a clear split between identity, stats, and actions.",
            "The player profile is the center of that system. A banner and avatar sit above the Steam identity, rank, and gang, while time played, join date, and total bans read as a simple list. Recent bans stay on the same screen, so staff can judge an account without opening another page.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "The bans library is the heaviest screen in the product. Every row has to show the player, the admin, the length, the reason, and the current status, and the list is long enough that spacing and a repeated row structure matter more than decoration.",
            "A colored edge separates permanent bans from timed ones, and search sits above the table so a name or Steam ID can be found without scrolling the full history. The same row structure repeats, which makes a large moderation log possible to scan.",
          ],
        },
        { type: "figure", layout: "wide", images: [2] },
        {
          type: "copy",
          paragraphs: [
            "The store is the other half of the platform. Buy Tokens keeps Steam ID, receipt email, token amount, and total cost in one form, with PayPal as the single primary action. Recent payments stay beside the form so a purchase is never separated from the account history.",
            "The same visual system carries into Shelves, the server’s library of guides. Cards group roleplay, gangs, weapons, and staff documentation, with filters and a short activity feed so players can find a topic without leaving the dashboard.",
          ],
        },
        { type: "figure", layout: "medium", images: [3] },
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
            "I redesigned Hoplite, a platform for live debate and real-time audience interaction. The product had to do two jobs at once: explain the idea to new anchors, and give viewers a clear way to follow a live panel and back a side.",
            "The landing page is built as a direct pitch. A large headline, three short arguments, and a verified-anchor count sit on one screen, with a single path to apply. The type is editorial and the layout stays sparse, so the offer is readable before any product UI appears.",
            "The live view is where that offer becomes a tool. Two anchors sit side by side, each with a running total of audience support, a send action, and a simple set of reactions. Viewer and anchor see the same panel, which keeps the debate and the voting in one place.",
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
            "PayMore is a device trade-in business, and the work covered both the public site and the tools behind it. I designed the internal Free-Quote CRM, where staff appraise a device, account for repair cost, and set buyback and resale prices. The same project included the customer site, from the first visit through the trade-in path.",
            "The public side had to sell the service as clearly as the CRM calculates it. The Toronto launch materials lead with the offer to sell a console or a device for cash, and keep the store, the team, and the next step visible on the first screen.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "The website is organized around what people actually bring in. Categories cover phones, tablets, consoles, audio, and accessories, each with a direct route into the items available to buy or trade. The navigation splits Trade and Buy so a visitor does not have to guess which path they are on.",
            "Alongside the site, I designed the promotional set: posters for wearables and iPads, a store card for the Yonge Street location, and a wide banner for the electronics counter. They reuse the same green, type, and product photography so the ads and the website read as one brand.",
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
            "DDC is a website designed from scratch for Dzyuba Dental Clinic. The clinic needed a full public site: a homepage, consultation booking, a price list, doctor profiles, and a page about the clinic. The first screen had to establish the place and offer a booking action before anything else.",
            "The homepage opens on the treatment room and the team, with the clinic name and a single button to book a consultation. Navigation stays in a dark bar — services, prices, doctors, and contact — so the main paths are available from every page.",
          ],
        },
        { type: "figure", layout: "wide", images: [1] },
        {
          type: "copy",
          paragraphs: [
            "Below the hero, the site explains how the clinic works. Four short points cover precision, a transparent treatment plan, the look of the result, and how the patient is looked after. Each one is a small circle with an icon, set over a photograph of the clinic, so the values stay tied to the room.",
            "The doctors page uses the same tone. Portraits, names, and roles sit in a row, with a short note on the team and a link to the full list. The aim was a calm, trustworthy structure: enough information to choose a doctor, and a booking path that stays easy to find.",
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
