import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PROJECTS_DIR = path.join(ROOT, "docs", "project");

const WIDTHS = [640, 960, 1280] as const;
const LARGEST_WIDTH = Math.max(...WIDTHS);
const QUALITY = 80;
const GEN_DIR_NAME = "gen";

interface GalleryEntry {
  src: string;
  alt: string;
  full?: boolean;
}

interface ImageMeta {
  width: number;
  height: number;
}

type ProjectMeta = Record<string, ImageMeta>;

const isGalleryEntry = (value: unknown): value is GalleryEntry => {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  return (
    "src" in value &&
    typeof value.src === "string" &&
    "alt" in value &&
    typeof value.alt === "string"
  );
};

const variantName = (src: string, width: number): string =>
  `${src.replace(/\.[^.]+$/u, "")}@${width}.webp`;

/** Source screenshot (not a generated variant) under a project's images/. */
export const isSourceImage = (file: string): boolean =>
  !file.includes(`/${GEN_DIR_NAME}/`) &&
  /\/images\/[^/]+\.(?:webp|png|jpe?g|avif)$/iu.test(file);

/** A project's gallery manifest. */
export const isManifest = (file: string): boolean =>
  file.endsWith("/gallery.ts");

const loadManifest = async (manifestPath: string): Promise<GalleryEntry[]> => {
  const module: unknown = await import(pathToFileURL(manifestPath).href);
  const entries: unknown =
    typeof module === "object" && module !== null && "default" in module
      ? module.default
      : undefined;
  if (!Array.isArray(entries) || entries.length === 0) {
    throw new Error(
      `[gallery-images] Manifest ${manifestPath} is empty or invalid.`
    );
  }
  const valid = entries.filter(isGalleryEntry);
  if (valid.length !== entries.length) {
    throw new Error(
      `[gallery-images] Manifest ${manifestPath} has invalid entries.`
    );
  }
  return valid;
};

const generateProject = async (projectDir: string): Promise<number> => {
  const project = projectDir.slice(PROJECTS_DIR.length + 1);
  const manifestPath = path.join(projectDir, "gallery.ts");
  if (!existsSync(manifestPath)) {
    return 0;
  }

  const imagesDir = path.join(projectDir, "images");
  const genDir = path.join(imagesDir, GEN_DIR_NAME);
  const manifest = await loadManifest(manifestPath);

  mkdirSync(genDir, { recursive: true });

  const sources = manifest.map((entry) => {
    const sourcePath = path.join(imagesDir, entry.src);
    if (!existsSync(sourcePath)) {
      throw new Error(
        `[gallery-images] Image "${entry.src}" not found for project "${project}". ` +
          `Check docs/project/${project}/images/.`
      );
    }
    return { entry, sourcePath, sourceMtime: statSync(sourcePath).mtimeMs };
  });

  const expected = new Set<string>();
  const variantResults = await Promise.all(
    sources.flatMap(({ entry, sourcePath, sourceMtime }) =>
      WIDTHS.map(async (width) => {
        const name = variantName(entry.src, width);
        expected.add(name);
        const variantPath = path.join(genDir, name);
        const isStale =
          !existsSync(variantPath) ||
          statSync(variantPath).mtimeMs < sourceMtime;
        if (!isStale) {
          return 0;
        }

        const buffer = await sharp(sourcePath)
          .resize({ width })
          .webp({ quality: QUALITY })
          .toBuffer();
        const existing = existsSync(variantPath)
          ? readFileSync(variantPath)
          : null;
        if (existing !== null && existing.equals(buffer)) {
          return 0;
        }
        writeFileSync(variantPath, buffer);
        return 1;
      })
    )
  );

  // Prune variants that no manifest entry references.
  let pruned = 0;
  for (const file of readdirSync(genDir)) {
    if (file === "meta.json" || expected.has(file)) {
      continue;
    }
    if (statSync(path.join(genDir, file)).isFile()) {
      unlinkSync(path.join(genDir, file));
      pruned += 1;
    }
  }
  const written =
    variantResults.reduce<number>((sum, count) => sum + count, 0) + pruned;

  const metaEntries = await Promise.all(
    sources.map(async ({ entry }): Promise<[string, ImageMeta]> => {
      const largest = path.join(genDir, variantName(entry.src, LARGEST_WIDTH));
      const dimensions = await sharp(largest).metadata();
      if (dimensions.width === undefined || dimensions.height === undefined) {
        throw new Error(
          `[gallery-images] Could not read dimensions of ${largest}.`
        );
      }
      return [
        entry.src,
        { width: dimensions.width, height: dimensions.height },
      ];
    })
  );
  const meta: ProjectMeta = Object.fromEntries(metaEntries);

  const metaPath = path.join(genDir, "meta.json");
  const metaJson = `${JSON.stringify(meta, null, 2)}\n`;
  if (!existsSync(metaPath) || readFileSync(metaPath, "utf-8") !== metaJson) {
    writeFileSync(metaPath, metaJson);
    return written + 1;
  }
  return written;
};

/** Generate (or refresh) responsive variants for every project manifest. */
export const generateAll = async (): Promise<number> => {
  if (!existsSync(PROJECTS_DIR)) {
    return 0;
  }
  const projectDirs = readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(PROJECTS_DIR, entry.name));
  const results = await Promise.all(projectDirs.map(generateProject));
  return results.reduce((sum, count) => sum + count, 0);
};

const isDirectRun =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === import.meta.filename;

if (isDirectRun) {
  const started = Date.now();
  const run = async (): Promise<void> => {
    try {
      const written = await generateAll();
      const elapsed = Date.now() - started;
      if (written === 0) {
        console.log(`[gallery-images] up to date (${elapsed}ms)`);
      } else {
        console.log(
          `[gallery-images] wrote ${written} file(s) in ${elapsed}ms`
        );
      }
    } catch (error: unknown) {
      console.error(error instanceof Error ? error.message : error);
      process.exitCode = 1;
    }
  };
  void run();
}
