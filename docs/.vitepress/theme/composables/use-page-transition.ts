import { gsap } from "gsap";

const STAGGER_EACH = 0.07;
const STAGGER_CAP = 0.5;

const prefersReducedMotion = (): boolean =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Collects the visual blocks of a page: children of `root`, with elements
// that use `display: contents` (e.g. the markdown container and its inner
// wrapper) unwrapped so each paragraph, heading, list, etc. becomes a block.
const collectBlocks = (root: Element): Element[] => {
  const blocks: Element[] = [];

  const visit = (node: Element): void => {
    for (const child of node.children) {
      if (window.getComputedStyle(child).display === "contents") {
        visit(child);
      } else {
        blocks.push(child);
      }
    }
  };

  visit(root);

  return blocks;
};

export const onEnter = async (el: Element): Promise<void> => {
  if (prefersReducedMotion()) {
    return;
  }

  // onLeave fades out the wrapper itself and the wrapper persists across
  // route changes; the blocks animate individually, so reset the wrapper's
  // inline opacity before revealing them.
  gsap.set(el, { clearProps: "opacity,transform" });

  // PageShell renders a single layout container (HContainer) inside `el`;
  // its children are the visual blocks of the page.
  const shell = el.firstElementChild ?? el;
  const blocks = collectBlocks(shell);

  await gsap.fromTo(
    blocks.length ? blocks : [el],
    { opacity: 0, y: 8 },
    {
      opacity: 1,
      y: 0,
      delay: 0.08,
      duration: 0.4,
      ease: "power2.out",
      stagger: (index: number) => Math.min(index * STAGGER_EACH, STAGGER_CAP),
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
