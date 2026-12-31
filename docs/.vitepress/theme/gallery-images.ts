import type { GalleryEntry } from "./gallery-types";

export interface ResolvedImage {
  src: string;
  srcset: string;
  sizes: string;
  width: number;
  height: number;
  alt: string;
  full: boolean;
}

interface ManifestModule {
  default: GalleryEntry[];
}

interface ImageMeta {
  width: number;
  height: number;
}

type ProjectMeta = Record<string, ImageMeta>;

// Variants are pre-generated outside the build by scripts/gallery-images.ts
// (`pnpm run images`); this module only resolves them to URLs.
const variants = import.meta.glob<string>(
  "../../project/*/images/gen/*@*.webp",
  {
    eager: true,
    import: "default",
  }
);

const metas = import.meta.glob<ProjectMeta>(
  "../../project/*/images/gen/meta.json",
  {
    eager: true,
    import: "default",
  }
);

const manifests = import.meta.glob<ManifestModule>(
  "../../project/*/gallery.ts",
  {
    eager: true,
  }
);

const FULL_ASPECT = 1.5;

const SIZES_FULL = "(max-width: 42rem) calc(100vw - 3rem), 39rem";
const SIZES_HALF = "(max-width: 42rem) calc(50vw - 1.75rem), 19.25rem";

type DraftImage = Omit<ResolvedImage, "sizes">;

interface VariantRef {
  width: number;
  url: string;
}

const VARIANT_WIDTH = /@(?<width>\d+)\.webp$/u;

const findVariants = (project: string, src: string): VariantRef[] => {
  const prefix = `../../project/${project}/images/gen/${src.replace(/\.[^.]+$/u, "")}@`;
  const found: VariantRef[] = [];
  for (const [key, url] of Object.entries(variants)) {
    if (!key.startsWith(prefix)) {
      continue;
    }
    const widthText = VARIANT_WIDTH.exec(key)?.groups?.width;
    if (widthText !== undefined) {
      found.push({ width: Number(widthText), url });
    }
  }
  return found.toSorted((a, b) => a.width - b.width);
};

export const useGallery = (project: string): ResolvedImage[] => {
  const manifestKey = `../../project/${project}/gallery.ts`;
  if (!(manifestKey in manifests)) {
    throw new Error(
      `[Gallery] No manifest for project "${project}". ` +
        `Expected docs/project/${project}/gallery.ts.`
    );
  }
  const manifest = manifests[manifestKey].default;

  const metaKey = `../../project/${project}/images/gen/meta.json`;
  const meta: ProjectMeta | undefined = metas[metaKey];
  if (meta === undefined) {
    throw new Error(
      `[Gallery] No generated metadata for project "${project}". ` +
        `Run "pnpm run images" first.`
    );
  }

  const images: DraftImage[] = manifest.map((entry) => {
    if (!entry.alt) {
      throw new Error(
        `[Gallery] Image "${entry.src}" in project "${project}" is missing alt text.`
      );
    }

    const entryMeta: ImageMeta | undefined = meta[entry.src];
    if (entryMeta === undefined) {
      throw new Error(
        `[Gallery] Image "${entry.src}" in project "${project}" has no generated metadata. ` +
          `Run "pnpm run images" first.`
      );
    }

    const entryVariants = findVariants(project, entry.src);
    const fallback = entryVariants.at(-1);
    if (!fallback) {
      throw new Error(
        `[Gallery] No generated variants for "${entry.src}" in project "${project}". ` +
          `Run "pnpm run images" first.`
      );
    }

    return {
      src: fallback.url,
      srcset: entryVariants
        .map((variant) => `${variant.url} ${variant.width}w`)
        .join(", "),
      width: entryMeta.width,
      height: entryMeta.height,
      alt: entry.alt,
      full: entry.full ?? entryMeta.width / entryMeta.height >= FULL_ASPECT,
    };
  });

  let start = 0;
  while (start < images.length) {
    if (images[start].full) {
      start += 1;
      continue;
    }
    let end = start + 1;
    while (end < images.length && !images[end].full) {
      end += 1;
    }
    if ((end - start) % 2 === 1) {
      images[end - 1].full = true;
    }
    start = end;
  }

  return images.map((image) => ({
    ...image,
    sizes: image.full ? SIZES_FULL : SIZES_HALF,
  }));
};
