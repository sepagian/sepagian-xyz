import { gsap } from "gsap";
import { onBeforeUnmount, onMounted, toValue } from "vue";
import type { MaybeRefOrGetter } from "vue";

import { isInitialRevealDone, onInitialReveal } from "./use-initial-reveal";

export const useProjectGridReveal = (
  target: MaybeRefOrGetter<HTMLElement | null | undefined>
): void => {
  let cancelled = false;
  let stopWaiting: (() => void) | undefined;

  onBeforeUnmount(() => {
    cancelled = true;
    stopWaiting?.();
  });

  onMounted(() => {
    const el = toValue(target);
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const cards = el.querySelectorAll(":scope > *");
    if (!cards.length) {
      return;
    }

    const animate = (delay: number): void => {
      gsap.context(() => {
        gsap.from(cards, {
          opacity: 0,
          y: 16,
          duration: 0.65,
          delay,
          ease: "power2.out",
          stagger: 0.08,
          clearProps: "opacity,transform",
        });
      }, el);
    };

    if (isInitialRevealDone()) {
      animate(0.5);
      return;
    }

    stopWaiting = onInitialReveal(() => {
      if (cancelled) {
        return;
      }
      animate(0.1);
    });
  });
};
