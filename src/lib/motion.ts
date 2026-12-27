import { useLayoutEffect, type RefObject } from "react";
import { calm } from "./go";

const EASE = "cubic-bezier(0.2, 0.7, 0.1, 1)";
const STEP = 45;

/** Comes up into place. `translate` leaves an element's own transforms alone. */
export const rise = (el: Element, delay = 0, by = 14) =>
  el.animate([{ opacity: 0, translate: `0 ${by}px` }, { opacity: 1, translate: "0 0" }], {
    duration: 620,
    delay,
    easing: EASE,
    fill: "backwards",
  });

/** Counts up to the number an element already says, so its text is right without this too. */
function count(el: Element, delay: number) {
  const text = el.firstChild as Text;
  const full = text.data;
  const end = Number(full.match(/[\d,]+/)?.[0].replace(/,/g, ""));
  if (!end) return;
  const start = performance.now() + delay;
  const tick = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / 1300));
    const at = Math.round(end * (1 - (1 - t) ** 4));
    text.data = t === 1 ? full : full.replace(/[\d,]+/, at.toLocaleString("en-US"));
    if (t < 1) requestAnimationFrame(tick);
  };
  tick(start);
}

/**
 * Everything inside marked `data-rise` comes up as it is first scrolled to, one after
 * the other, and `data-count` counts up. The app that is travelling here (lib/go.ts)
 * is left out: it is already on its way.
 */
export function useArrival(root: RefObject<HTMLElement>) {
  useLayoutEffect(() => {
    if (!root.current || calm()) return;
    const { going } = document.documentElement.dataset;
    const waiting = [...root.current.querySelectorAll<HTMLElement>("[data-rise]")].filter(
      (el) => !going || !el.querySelector(`[data-app="${going}"]`),
    );
    const show = new IntersectionObserver(
      (seen) =>
        seen
          .filter((s) => s.isIntersecting)
          .forEach(({ target }, i) => {
            const delay = Math.min(i, 12) * STEP;
            show.unobserve(target);
            target.removeAttribute("data-waiting");
            rise(target, delay);
            target.querySelectorAll("[data-count]").forEach((n) => count(n, delay));
          }),
      { rootMargin: "0px 0px -5% 0px" },
    );
    waiting.forEach((el) => {
      el.setAttribute("data-waiting", "");
      show.observe(el);
    });
    return () => {
      show.disconnect();
      waiting.forEach((el) => el.removeAttribute("data-waiting"));
    };
  }, [root]);
}
