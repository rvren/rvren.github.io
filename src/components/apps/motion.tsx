import { useCallback, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useIsPresent, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

/** For what appears: quick to answer, slow to settle. What travels uses `ease-glide` (Tailwind config). */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** The new waits this long, so that the old is gone and two texts never lie on each other. */
export const CLEAR = 0.13;

/** Which way the reader is going: 1 is right or down the list, -1 is back. */
export type Move = { x: number; y: number };
export const STILL: Move = { x: 0, y: 0 };

/** For a reader who asked for less motion, things fade where they are. */
export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The highlight of a row of tabs. It sits last in the row and moves to whichever
 * neighbour is current, giving its box as --x, --y, --w and --h, so the class
 * decides whether that is a pill, a ring, a bar or a dot.
 */
export function Glide({ on, className }: { on: string | number; className: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  const place = useCallback((glide: boolean) => {
    const el = ref.current;
    const to = el?.parentElement?.querySelector<HTMLElement>(
      ':scope > [aria-current="true"], :scope > [aria-pressed="true"]',
    );
    if (!el || !to) return;
    const box = [to.offsetLeft, to.offsetTop, to.offsetWidth, to.offsetHeight].join();
    if (el.dataset.box === box) return;
    // The first placing, and a new window size, are not moves.
    el.toggleAttribute("data-still", !glide || !el.dataset.box);
    el.dataset.box = box;
    el.style.setProperty("--x", `${to.offsetLeft}px`);
    el.style.setProperty("--y", `${to.offsetTop}px`);
    el.style.setProperty("--w", `${to.offsetWidth}px`);
    el.style.setProperty("--h", `${to.offsetHeight}px`);
    void el.offsetWidth;
    el.removeAttribute("data-still");
  }, []);

  useLayoutEffect(() => place(true), [on, place]);
  useLayoutEffect(() => {
    const row = ref.current?.parentElement;
    if (!row) return;
    const watch = new ResizeObserver(() => place(false));
    for (const el of [row, ...row.children]) watch.observe(el);
    return () => watch.disconnect();
  }, [place]);

  return (
    <span
      ref={ref}
      aria-hidden
      className={cn(
        "pointer-events-none absolute left-0 top-0 h-[var(--h)] w-[var(--w)] translate-x-[var(--x)] translate-y-[var(--y)] transition-[transform,width,background-color,box-shadow] duration-glide ease-glide data-[still]:transition-none",
        className,
      )}
    />
  );
}

const pane: Variants = {
  enter: ({ x, y }: Move) => ({ opacity: 0, x: x * 14, y: y * 12 }),
  show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.36, delay: CLEAR, ease: EASE } },
  leave: ({ x, y }: Move) => ({
    opacity: 0,
    x: x * -10,
    y: y * -8,
    transition: { duration: 0.12, ease: "easeIn" },
  }),
};

/** For the parts of a `Swap` that should follow each other in: `custom={{ ...move, i }}`. */
export const inTurn: Variants = {
  enter: ({ x, y }: Move & { i: number }) => ({ opacity: 0, x: x * 18, y: y * 14 }),
  show: ({ i }: Move & { i: number }) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.42, delay: CLEAR + i * 0.05, ease: EASE },
  }),
  leave: {},
};

/**
 * Changes its content when `id` does: the old leaves the way the reader is
 * going, the new follows it in, and the height eases from one to the other so
 * that what is below never jumps.
 */
export function Swap({
  id,
  move,
  turns,
  className,
  paneClassName,
  style,
  children,
}: {
  id: string | number;
  move: Move;
  /** The content moves itself, part by part, with `inTurn`. */
  turns?: boolean;
  className?: string;
  paneClassName?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const fit = useCallback((height: number) => {
    if (box.current) box.current.style.height = `${height}px`;
  }, []);
  return (
    <div
      ref={box}
      className={cn("grid content-start transition-[height] duration-glide ease-glide", className)}
    >
      <AnimatePresence initial={false} custom={move}>
        <Pane key={id} move={turns ? STILL : move} fit={fit} className={paneClassName} style={style}>
          {children}
        </Pane>
      </AnimatePresence>
    </div>
  );
}

function Pane({
  move,
  fit,
  className,
  style,
  children,
}: {
  move: Move;
  fit: (height: number) => void;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const present = useIsPresent();
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !present) return;
    const measure = () => fit(el.offsetHeight);
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, [present, fit]);
  return (
    <motion.div
      ref={ref}
      custom={move}
      variants={pane}
      initial="enter"
      animate="show"
      exit="leave"
      style={style}
      className={cn("min-w-0 self-start [grid-area:1/1]", !present && "pointer-events-none", className)}
    >
      {children}
    </motion.div>
  );
}
