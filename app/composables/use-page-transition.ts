import { gsap } from "gsap";

type Done = () => void;

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const onEnter = (el: Element, done: Done): void => {
  if (prefersReducedMotion()) {
    done();
    return;
  }

  gsap.fromTo(
    el,
    { opacity: 0, y: 8 },
    {
      opacity: 1,
      y: 0,
      delay: 0.5,
      duration: 0.6,
      ease: "power2.out",
      clearProps: "opacity,transform",
      onComplete: done,
    }
  );
};

export const onLeave = (el: Element, done: Done): void => {
  if (prefersReducedMotion()) {
    done();
    return;
  }

  gsap.to(el, {
    opacity: 0,
    duration: 0.25,
    ease: "power1.in",
    onComplete: done,
  });
};
