import { gsap } from "gsap";

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const onEnter = async (el: Element): Promise<void> => {
  if (prefersReducedMotion()) {
    return;
  }

  await gsap.fromTo(
    el,
    { opacity: 0, y: 8 },
    {
      opacity: 1,
      y: 0,
      delay: 0.08,
      duration: 0.4,
      ease: "power2.out",
      clearProps: "opacity,transform",
    }
  );
};

export const onLeave = async (el: Element): Promise<void> => {
  if (prefersReducedMotion()) {
    return;
  }

  await gsap.to(el, {
    opacity: 0,
    duration: 0.2,
    ease: "power1.in",
  });
};
