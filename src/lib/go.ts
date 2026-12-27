import { useCallback } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";

/** For a reader who asked for less motion, pages and pictures change in place. */
export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const onScreen = (el: Element) => {
  const { top, bottom, width } = el.getBoundingClientRect();
  return width > 0 && bottom > 0 && top < window.innerHeight;
};

let changing: ReturnType<typeof document.startViewTransition> | null = null;

/** Draws a change of the page. It can be cut short, by the next change or by a click. */
function draw(change: () => void) {
  const drawn = document.startViewTransition(change);
  changing = drawn;
  drawn.ready.catch(() => undefined);
  drawn.finished.finally(() => {
    if (changing === drawn) changing = null;
  });
  return drawn;
}

// While a change is drawn the browser gives clicks to the root, and not to what is seen
// there. Such a click ends the change and goes to what it was meant for.
document.addEventListener("click", async (e) => {
  if (e.target !== document.documentElement) return;
  changing?.skipTransition();
  await changing?.finished;
  document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("a, button, summary, input")?.click();
});

/** Which side the next page comes in from, when it has one. */
export type Way = "back" | "on";

/**
 * Goes to a page. Where the browser can, the icon of `app` travels from its place on
 * this page to its place on the next, wherever each of them marks it with `data-app`.
 */
export function useGo() {
  const navigate = useNavigate();
  return useCallback(
    (to: string, app?: string, way?: Way) => {
      if (!document.startViewTransition || calm()) return navigate(to);
      const icon = () =>
        [...document.querySelectorAll<HTMLElement>(`[data-app="${app}"]`)].find(onScreen);
      const carry = (el: HTMLElement | undefined, on: boolean) =>
        el?.style.setProperty("view-transition-name", on ? "app" : "none");

      const from = icon();
      let landed: HTMLElement | undefined;
      carry(from, true);
      const { dataset } = document.documentElement;
      if (from) dataset.going = app;
      if (way) dataset.way = way;
      const change = draw(() => {
        flushSync(() => navigate(to));
        carry(from, false);
        landed = icon();
        carry(landed, true);
      });
      change.finished.finally(() => {
        carry(landed, false);
        delete dataset.going;
        delete dataset.way;
      });
    },
    [navigate],
  );
}

/**
 * Changes what this page shows. What `named` finds before and after travels from the
 * one place to the other, matched by the name it is given.
 */
export function reshape(named: () => [string, HTMLElement][], change: () => void) {
  if (!document.startViewTransition || calm()) return change();
  const name = (on: boolean) =>
    named().forEach(([n, el]) => el.style.setProperty("view-transition-name", on && onScreen(el) ? n : "none"));
  name(true);
  const reshaping = draw(() => {
    name(false);
    flushSync(change);
    name(true);
  });
  reshaping.finished.finally(() => name(false));
}

/** Changes the theme from the button outwards, the way a lens opens. */
export function openFrom(button: Element, change: () => void) {
  if (!document.startViewTransition || calm()) return change();
  const { left, top, width, height } = button.getBoundingClientRect();
  const [x, y] = [left + width / 2, top + height / 2];
  const far = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const root = document.documentElement;
  root.toggleAttribute("data-opening", true);
  const opening = draw(() => flushSync(change));
  opening.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.3, 0.7, 0.1, 1)", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    .catch(() => undefined);
  opening.finished.finally(() => root.removeAttribute("data-opening"));
}
