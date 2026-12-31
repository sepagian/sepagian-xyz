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
  src?: string;
  width?: number;
  height?: number;
}

const srcsets = import.meta.glob<string>(
  "../../project/*/images/*.{webp,png,jpg,jpeg,avif}",
  {
    eager: true,
    query: "?w=640;960;1280&format=webp&as=srcset",
    import: "default",
  }
);

const metas = import.meta.glob<ImageMeta>(
  "../../project/*/images/*.{webp,png,jpg,jpeg,avif}",
  {
    eager: true,
    query: "?w=1280&format=webp&as=metadata",
  }
);

const manifests = import.meta.glob<ManifestModule>(
  "../../project/*/gallery.ts",
  { eager: true }
);

const FULL_ASPECT = 1.5;

const SIZES_FULL = "(max-width: 42rem) calc(100vw - 3rem), 39rem";
const SIZES_HALF = "(max-width: 42rem) calc(50vw - 1.75rem), 19.25rem";

type DraftImage = Omit<ResolvedImage, "sizes">;

export const useGallery = (project: string): ResolvedImage[] => {
  const manifestKey = `../../project/${project}/gallery.ts`;
  if (!(manifestKey in manifests)) {
    throw new Error(
      `[Gallery] No manifest for project "${project}". ` +
        `Expected docs/project/${project}/gallery.ts.`
    );
  }
  const manifest = manifests[manifestKey].default;

  const images: DraftImage[] = manifest.map((entry) => {
    const imageKey = `../../project/${project}/images/${entry.src}`;
    if (!(imageKey in srcsets) || !(imageKey in metas)) {
      throw new Error(
        `[Gallery] Image "${entry.src}" not found for project "${project}". ` +
          `Check docs/project/${project}/images/.`
      );
    }
    if (!entry.alt) {
      throw new Error(
        `[Gallery] Image "${entry.src}" in project "${project}" is missing alt text.`
      );
    }

    const meta = metas[imageKey];
    const width = meta.width ?? 1280;
    const height = meta.height ?? 720;
    return {
      src: meta.src ?? "",
      srcset: srcsets[imageKey],
      width,
      height,
      alt: entry.alt,
      full: entry.full ?? width / height >= FULL_ASPECT,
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
