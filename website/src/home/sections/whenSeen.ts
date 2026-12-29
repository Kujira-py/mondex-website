/** Runs a scene once, when `share` of the element (or of the screen, if the
    element is taller) is in view. `ready` runs first, as soon as the page can
    set the scene's opening state: until then, and without JavaScript, the
    markup shows how the scene ends. */
export function whenSeen(
  element: HTMLElement | null,
  share: number,
  { ready, run }: { ready: () => void; run: () => void },
) {
  if (!element) return undefined;
  let set = false;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!set) ready();
      set = true;
      const screen = entry.rootBounds?.height ?? window.innerHeight;
      const seen = entry.intersectionRect.height;
      if (seen < Math.min(entry.boundingClientRect.height, screen) * share || !seen) return;
      observer.disconnect();
      run();
    },
    { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
  );
  observer.observe(element);
  return () => observer.disconnect();
}

/** With Reduce Motion a scene never leaves its final state. */
export const wantsStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
