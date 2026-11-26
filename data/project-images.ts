import fs from "node:fs/promises";
import path from "node:path";

const IMAGE_ROOT = path.join(process.cwd(), "public", "images", "projects");

const IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"]);

const FOLDERS_BY_SLUG: Record<string, string> = {
  "yuliadevs-course": "Yudaev's course",
  behance: "Behance",
  coworking: "Coworking",
  "alara-dashboard": "Alara dashboard",
  "future-tech": "Future Tech",
  "stream-vibe": "Stream Vibe",
  "modern-wallet-app": "Modern wallet app",
  "dark-rp": "Dark RP",
  hoplite: "Hoplite",
  paymore: "PayMore",
  ddc: "DDC",
};

const UNLINKED_FOLDERS = new Set(["R5 Studio"]);

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type FrameLayout = "wide" | "medium" | "narrow" | "pair";

export type GalleryRow = {
  layout: FrameLayout;
  images: GalleryImage[];
};

const FRAME_LAYOUTS: Record<string, FrameLayout[]> = {
  "yuliadevs-course": ["wide", "wide"],
  behance: ["pair", "pair", "wide"],
  coworking: ["medium", "medium", "narrow"],
  "alara-dashboard": ["wide", "wide", "wide"],
  "future-tech": ["wide", "medium", "narrow"],
  "stream-vibe": ["wide", "wide", "narrow"],
  "modern-wallet-app": ["medium", "medium", "narrow"],
  "dark-rp": ["wide", "wide", "wide", "medium"],
  hoplite: ["wide", "medium"],
  paymore: ["medium", "wide", "medium"],
  ddc: ["wide", "wide", "wide"],
};

async function readPngSize(filePath: string) {
  const handle = await fs.open(filePath, "r");

  try {
    const header = Buffer.alloc(24);
    const { bytesRead } = await handle.read(header, 0, 24, 0);
    const isPng =
      bytesRead >= 24 &&
      header[0] === 0x89 &&
      header[1] === 0x50 &&
      header[2] === 0x4e &&
      header[3] === 0x47;

    if (!isPng) return null;

    return {
      width: header.readUInt32BE(16),
      height: header.readUInt32BE(20),
    };
  } finally {
    await handle.close();
  }
}

async function warnUnmappedFolders() {
  "use cache";

  let folders: string[] = [];
  try {
    const entries = await fs.readdir(IMAGE_ROOT, { withFileTypes: true });
    folders = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  } catch {
    return;
  }

  const mapped = new Set(Object.values(FOLDERS_BY_SLUG));
  const missing = folders.filter(
    (folder) => !mapped.has(folder) && !UNLINKED_FOLDERS.has(folder),
  );
  if (missing.length > 0) {
    console.warn(
      `Project image folders are not linked to a case page: ${missing.join(", ")}`,
    );
  }
}

export async function getProjectImages(slug: string, title: string): Promise<GalleryImage[]> {
  "use cache";
  await warnUnmappedFolders();

  const folder = FOLDERS_BY_SLUG[slug];
  if (!folder) return [];

  const dir = path.join(IMAGE_ROOT, folder);

  let entries: string[];
  try {
    entries = await fs.readdir(dir);
  } catch {
    return [];
  }

  const files = entries
    .filter((file) => IMAGE_EXT.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

  const images = await Promise.all(
    files.map(async (file, index) => {
      const size = await readPngSize(path.join(dir, file));
      if (!size || size.width < 1 || size.height < 1) return null;

      return {
        src: `/images/projects/${folder}/${file}`,
        alt: `${title} — ${index + 1}`,
        width: size.width,
        height: size.height,
      };
    }),
  );

  return images.filter((image): image is GalleryImage => image !== null);
}

export function groupProjectImages(slug: string, images: GalleryImage[]): GalleryRow[] {
  const roles = FRAME_LAYOUTS[slug] ?? [];
  const rows: GalleryRow[] = [];

  for (let index = 0; index < images.length; index += 1) {
    const layout = roles[index] ?? "wide";
    const next = images[index + 1];

    if (layout === "pair" && roles[index + 1] === "pair" && next) {
      rows.push({ layout: "pair", images: [images[index], next] });
      index += 1;
      continue;
    }

    rows.push({
      layout: layout === "pair" ? "wide" : layout,
      images: [images[index]],
    });
  }

  return rows;
}
