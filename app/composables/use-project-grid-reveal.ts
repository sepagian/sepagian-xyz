import { gsap } from "gsap";

export const useProjectGridReveal = (
  target: MaybeRefOrGetter<HTMLElement | null | undefined>
): void => {
  onMounted(() => {
    const el = toValue(target);
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const cards = el.querySelectorAll(":scope > *");
    if (!cards.length) {
      return;
    }

    gsap.context(() => {
      gsap.from(cards, {
        opacity: 0,
        y: 16,
        duration: 0.65,
        delay: 0.5,
        ease: "power2.out",
        stagger: 0.08,
        clearProps: "opacity,transform",
      });
    }, el);
  });
};
