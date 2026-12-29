// Switching the language keeps the place: the same section, as far into it.
// Both languages of a page have the same sections in the same order.
const LINE = 84; // just under the header
let place: { index: number; share: number; from: string } | undefined;

const sections = () => [...document.querySelectorAll<HTMLElement>('main section')];

export function keepPlace() {
  const all = sections();
  const index = all.findLastIndex((section) => section.getBoundingClientRect().top <= LINE);
  if (index < 0) return;
  const box = all[index].getBoundingClientRect();
  place = { index, share: (LINE - box.top) / box.height, from: window.location.pathname };
}

export function restorePlace(path: string) {
  if (!place || place.from === path) return;
  const { index, share } = place;
  place = undefined;
  const go = () => {
    const box = sections()[index]?.getBoundingClientRect();
    if (box)
      window.scrollTo({
        top: window.scrollY + box.top + share * box.height - LINE,
        behavior: 'instant',
      });
  };
  // Once when the page is there, once more when its layout has settled.
  requestAnimationFrame(() => requestAnimationFrame(go));
  setTimeout(go, 250);
}
