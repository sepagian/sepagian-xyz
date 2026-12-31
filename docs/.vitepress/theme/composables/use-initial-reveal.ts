import { gsap } from "gsap";
import { onMounted, ref } from "vue";
import type { Ref } from "vue";

const MAX_WAIT_MS = 4000;
const REVEAL_DURATION = 0.6;

type RevealListener = () => void;

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let revealed = false;
const revealListeners = new Set<RevealListener>();

const setBooting = (booting: boolean): void => {
  document.documentElement.classList.toggle("is-booting", booting);
};

const markRevealed = (): void => {
  if (revealed) {
    return;
  }
  revealed = true;
  for (const listener of revealListeners) {
    listener();
  }
  revealListeners.clear();
};

export const isInitialRevealDone = (): boolean => revealed;

export const onInitialReveal = (listener: RevealListener): (() => void) => {
  revealListeners.add(listener);
  if (revealed) {
    revealListeners.delete(listener);
    listener();
  }
  return () => {
    revealListeners.delete(listener);
  };
};

const waitForFonts = async (): Promise<void> => {
  if (!("fonts" in document)) {
    return;
  }
  await document.fonts.ready;
};

const isInViewport = (img: HTMLImageElement): boolean => {
  const rect = img.getBoundingClientRect();
  return (
    rect.bottom >= 0 &&
    rect.right >= 0 &&
    rect.top <= window.innerHeight &&
    rect.left <= window.innerWidth
  );
};

const waitForImages = async (): Promise<void> => {
  const images = [...document.images].filter(
    (img) => img.loading !== "lazy" || isInViewport(img)
  );
  const pending: Promise<void>[] = [];
  for (const img of images) {
    pending.push(img.decode());
  }
  await Promise.allSettled(pending);
};

export const useInitialReveal = (): Ref<boolean> => {
  const booting = ref(true);

  onMounted(async () => {
    const root = document.querySelector<HTMLElement>("#app");
    if (!root) {
      booting.value = false;
      setBooting(false);
      markRevealed();
      return;
    }

    let finished = false;

    const reveal = (): void => {
      if (finished) {
        return;
      }
      finished = true;
      booting.value = false;
      setBooting(false);
      markRevealed();

      if (prefersReducedMotion()) {
        return;
      }

      gsap.fromTo(
        root,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: REVEAL_DURATION,
          ease: "power2.out",
          onComplete: () => {
            gsap.set(root, { clearProps: "opacity,transform" });
          },
        }
      );
    };

    const timer = setTimeout(reveal, MAX_WAIT_MS);

    await Promise.allSettled([waitForFonts(), waitForImages()]);
    clearTimeout(timer);
    reveal();
  });

  return booting;
};
