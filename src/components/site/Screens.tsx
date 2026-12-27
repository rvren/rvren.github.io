import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { motion } from "framer-motion";
import type { AppDetail } from "@/data/apps";
import { calm, reshape } from "@/lib/go";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";
import { Shot } from "./Shot";

/**
 * An app's screens on a panel of its own colour, with the rest of them below. A
 * reader with a mouse has a lens to move over the panel; a click opens the screen
 * at full size, which is also how it is read on a phone.
 */
export function Screens({ name, detail }: { name: string; detail: AppDetail }) {
  const { shots, ground, shotNote } = detail;
  const [index, setIndex] = useState(0);
  // A screen is only fetched once someone is on their way to it, and then kept.
  const [wanted, setWanted] = useState<number[]>([0]);
  const [lens, setLens] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const panel = useRef<HTMLButtonElement>(null);

  const want = (i: number) => setWanted((w) => (w.includes(i) ? w : [...w, i]));
  const show = (i: number) => {
    want(i);
    setIndex(i);
  };
  const look = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    if (!lens) setLens(true);
    const el = panel.current!;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${(e.clientX - r.left).toFixed(1)}px`);
    el.style.setProperty("--gy", `${(e.clientY - r.top).toFixed(1)}px`);
    el.style.setProperty("--pw", `${r.width}px`);
    el.style.setProperty("--ph", `${r.height}px`);
  };

  // Each picture of the screen grows out of the panel to its full size, and goes back.
  const resize = (change: () => void) =>
    reshape(() => {
      const large = [...document.querySelectorAll<HTMLElement>("dialog[open] img")];
      const inPanel = panel.current!.querySelectorAll<HTMLElement>(":scope > .stage > [data-on] :is(.shot-window, .shot-phone)");
      return (large.length ? large : [...inPanel]).map((el, i) => [`screen-${i}`, el]);
    }, change);

  const layers = (size: "panel" | "close") =>
    shots.map(
      (s, i) =>
        wanted.includes(i) && (
          <span key={s.title} aria-hidden={i !== index} data-on={i === index || undefined} className="layer">
            <Shot shot={s} size={size} described={size === "panel" && i === index} eager />
          </span>
        ),
    );

  return (
    <section aria-label={`${name}, screens`} style={{ "--ground": ground } as CSSProperties}>
      <button
        ref={panel}
        type="button"
        onPointerMove={look}
        onClick={() => resize(() => setOpen(index))}
        data-testid="screen"
        aria-label={`${shots[index].title}. Open full size`}
        className={cn("panel", shots.some((s) => s.phone) && "tall")}
      >
        <span className="stage">{layers("panel")}</span>
        {lens && (
          <span aria-hidden className="loupe">
            <span className="lens [--rim-width:1rem] [--s:100%] [--stand:9rem]" />
            <span className="loupe-pane">
              <span className="loupe-view">
                <span className="stage">{layers("close")}</span>
              </span>
            </span>
          </span>
        )}
      </button>

      <motion.div
        layoutScroll
        role="group"
        aria-label="Screens"
        className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 pt-5 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:gap-5 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {shots.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-pressed={i === index}
            data-testid={`shot-${i + 1}`}
            onPointerEnter={() => want(i)}
            onFocus={() => want(i)}
            onClick={(e) => {
              show(i);
              e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
            }}
            className="group w-[11.5rem] shrink-0 self-start rounded-lg text-left lg:w-auto lg:flex-1 lg:shrink"
          >
            <span className="thumb block overflow-hidden rounded-[0.6rem]">
              <Shot shot={s} size="thumb" />
            </span>
            <span aria-hidden className="mt-2.5 block h-0.5">
              {i === index && (
                <motion.i
                  layoutId={`${name} shown`}
                  transition={{ duration: calm() ? 0 : 0.5, ease: [0.3, 0.75, 0.15, 1] }}
                  className="block h-full rounded-full bg-foreground"
                />
              )}
            </span>
            <span className="mt-2.5 block text-[0.92rem] font-medium leading-snug">{s.title}</span>
            <span className="mt-1 block text-[0.875rem] leading-snug text-muted-foreground">{s.detail}</span>
          </button>
        ))}
      </motion.div>
      <p className="mt-6 flex flex-wrap justify-between gap-x-10 gap-y-1 text-[0.875rem] text-muted-foreground">
        <span>{shotNote}</span>
        <span className="hidden [@media(hover:hover)]:inline">Move over a screen to look closer. Click for full size.</span>
        <span className="[@media(hover:hover)]:hidden">Tap a screen for full size.</span>
      </p>

      {open !== null && (
        <Lightbox name={name} shots={shots} index={open} onIndex={setOpen} onClose={() => resize(() => {
          show(open);
          setOpen(null);
        })} />
      )}
    </section>
  );
}
