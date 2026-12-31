import {
  generateAll,
  isManifest,
  isSourceImage,
} from "../../../scripts/gallery-images";

interface GalleryWatcher {
  on: (event: string, listener: (file: unknown) => void) => unknown;
}

interface GalleryDevServer {
  watcher: GalleryWatcher;
}

interface GalleryImagesPlugin {
  name: string;
  apply: "serve";
  configureServer: (server: GalleryDevServer) => Promise<void>;
}

const DEBOUNCE_MS = 100;

const WATCH_EVENTS = ["change", "add", "unlink"] as const;

const regenerate = async (): Promise<void> => {
  try {
    await generateAll();
  } catch (error: unknown) {
    console.error("[gallery-images] regeneration failed:", error);
  }
};

/**
 * Keeps the pre-generated gallery variants in sync during `vitepress dev`:
 * generates anything missing on server start, then regenerates whenever the
 * dev server's own watcher reports a changed source image or manifest.
 *
 * Note: no cleanup function is returned on purpose. The listeners live on
 * vite's own watcher, whose lifecycle vite manages; returning a teardown
 * here would be unreliable because vite (vite-plus-core 8.x) can invoke the
 * configureServer post-hook early during server setup.
 */
export const galleryImagesDev = (): GalleryImagesPlugin => ({
  name: "gallery-images-dev",
  apply: "serve",
  async configureServer(server) {
    await generateAll();

    let timer: ReturnType<typeof setTimeout> | undefined;
    const onChange = (file: unknown): void => {
      const filePath = String(file);
      if (!isSourceImage(filePath) && !isManifest(filePath)) {
        return;
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        void regenerate();
      }, DEBOUNCE_MS);
    };

    for (const event of WATCH_EVENTS) {
      server.watcher.on(event, onChange);
    }
  },
});
