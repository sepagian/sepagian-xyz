import { gsap } from "gsap";
import { onBeforeUnmount, onMounted, toValue } from "vue";
import type { MaybeRefOrGetter } from "vue";

import { isInitialRevealDone, onInitialReveal } from "./use-initial-reveal";

export interface StaggerRevealOptions {
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  enterDelay?: number;
}

const DEFAULT_Y = 16;
const DEFAULT_DURATION = 0.65;
const DEFAULT_STAGGER = 0.08;
const DEFAULT_DELAY = 0.5;
const DEFAULT_ENTER_DELAY = 0.1;

export const useStaggerReveal = (
  target: MaybeRefOrGetter<HTMLElement | null | undefined>,
  options: StaggerRevealOptions = {}
): void => {
  const {
    y = DEFAULT_Y,
    duration = DEFAULT_DURATION,
    stagger = DEFAULT_STAGGER,
    delay = DEFAULT_DELAY,
    enterDelay = DEFAULT_ENTER_DELAY,
  } = options;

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

    const children = el.querySelectorAll(":scope > *");
    if (!children.length) {
      return;
    }

    const animate = (startDelay: number): void => {
      gsap.context(() => {
        gsap.from(children, {
          opacity: 0,
          y,
          duration,
          delay: startDelay,
          ease: "power2.out",
          stagger,
          clearProps: "opacity,transform",
        });
      }, el);
    };

    if (isInitialRevealDone()) {
      animate(delay);
      return;
    }

    stopWaiting = onInitialReveal(() => {
      if (cancelled) {
        return;
      }
      animate(enterDelay);
    });
  });
};
