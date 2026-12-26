import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Shot } from "@/data/apps";
import { cn } from "@/lib/utils";
import { calm, CLEAR, EASE, Glide, Swap, type Move } from "./motion";

const smallOf = (src: string) => src.replace(/\.webp$/, "-sm.webp");

/** One captured screen. The full-size file is only fetched where it is shown large. */
function Screen({
  src,
  alt,
  phone,
  sizes,
  eager,
  className,
}: {
  src: string;
  alt: string;
  phone?: boolean;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const [full, small] = phone ? [960, 480] : [2400, 1200];
  return (
    <img
      src={src}
      srcSet={`${smallOf(src)} ${small}w, ${src} ${full}w`}
      sizes={sizes}
      width={full}
      height={phone ? 2078 : 1500}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={className}
    />
  );
}

// The last size in each is a touch under what a phone draws (176px and 528px), so
// that a 3x phone takes the small file. The large one is no sharper to the eye there.
const PHONE = "(min-width: 1024px) 280px, (min-width: 640px) 230px, 160px";
const WIDE =
  "(min-width: 1440px) 930px, (min-width: 1024px) calc(100vw - 32rem), (min-width: 640px) 92vw, 400px";

/** Fetches an app's first screen ahead of time, so it is there on arrival. */
export function preload(shot: Shot) {
  for (const { src } of shot.images) {
    const [full, small] = shot.phone ? [960, 480] : [2400, 1200];
    const img = new Image();
    img.sizes = shot.phone ? PHONE : WIDE;
    img.srcset = `${smallOf(src)} ${small}w, ${src} ${full}w`;
  }
}

const layer: Variants = {
  enter: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3, delay: CLEAR, ease: EASE } },
  leave: ({ x, y }: Move) => ({
    opacity: 0,
    x: x * -28,
    y: y * -28,
    transition: { duration: 0.13, ease: "easeIn" },
  }),
};

/** The screens of an app that was just picked arrive one after the other. */
const arrive: Variants = {
  enter: ({ x, y }: Move) => ({ x: x * 52, y: y * 52 }),
  show: ({ n }: { n: number }) => ({
    x: 0,
    y: 0,
    transition: { type: "spring", stiffness: 230, damping: 28, delay: CLEAR + n * 0.055 },
  }),
  leave: {},
};

/**
 * An app's screens on a panel of its own colour. They swipe sideways, their
 * names above them (or the bars below, on a small screen) jump to one, and a
 * click opens the screen full size. The panel stays when the app changes, so
 * its colour glides from one to the next while the screens change on top.
 */
export function Stage({
  app,
  tagline,
  shots,
  look,
  move,
  index,
  onIndex,
}: {
  app: string;
  tagline: string;
  shots: Shot[];
  /** The app's colours, as style variables, for the layer that is on its way out. */
  look: CSSProperties;
  move: Move;
  index: number;
  onIndex: (i: number) => void;
}) {
  // By app, because the last one is still there while it leaves.
  const tracks = useRef<Record<string, HTMLDivElement | null>>({});
  const names = useRef<Record<string, HTMLDivElement | null>>({});
  /** The screen a tab is scrolling to; the ones it passes on the way do not count. */
  const heading = useRef<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [step, setStep] = useState({ app, index, x: 0 });
  if (step.app !== app || step.index !== index) {
    setStep({ app, index, x: step.app === app && !calm() ? Math.sign(index - step.index) : 0 });
  }
  const free = () => {
    heading.current = null;
  };

  // Picked again while it was still leaving, an app starts at its first screen too.
  useLayoutEffect(() => {
    heading.current = null;
    tracks.current[app]?.scrollTo({ left: 0, behavior: "instant" });
  }, [app]);

  // Where the names do not all fit, keep the one in view on show.
  useEffect(() => {
    const row = names.current[app];
    const on = row?.children[index] as HTMLElement | undefined;
    if (!row || !on) return;
    row.scrollTo({ left: on.offsetLeft - (row.clientWidth - on.clientWidth) / 2, behavior: pace() });
  }, [app, index]);

  const go = (i: number) => {
    const el = tracks.current[app];
    if (!el) return;
    const there = Math.abs(el.scrollLeft / el.clientWidth - i) < 0.02;
    heading.current = there ? null : i;
    onIndex(i);
    el.scrollTo({ left: i * el.clientWidth, behavior: pace() });
  };

  return (
    <div>
      <div
        className="relative h-[29rem] overflow-hidden rounded-[32px] transition-colors duration-500 ease-glide sm:h-[36rem] lg:h-[var(--stage)] lg:rounded-[36px] lg:[--stage:clamp(23rem,calc(100svh-25.1rem),40rem)]"
        style={{ background: "var(--ground)" }}
      >
        <AnimatePresence initial={false} custom={move}>
          <motion.div
            key={app}
            custom={move}
            variants={layer}
            initial="enter"
            animate="show"
            exit="leave"
            className="absolute inset-0"
            style={{ ...look, color: "var(--ink)" }}
          >
            <div aria-hidden className="px-6 pt-6 lg:hidden">
              <p className="font-display text-[2.4rem] font-medium leading-none tracking-[-0.045em]">
                {app}
              </p>
              <p className="mt-3 max-w-[22em] text-[1.02rem] leading-snug opacity-85">{tagline}</p>
            </div>
            <div
              ref={(el) => {
                names.current[app] = el;
              }}
              role="group"
              aria-label={`${app} screens`}
              className="relative isolate hidden gap-0.5 overflow-x-auto px-6 pt-5 [scrollbar-width:none] lg:flex [&::-webkit-scrollbar]:hidden"
            >
              {shots.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => go(i)}
                  className={cn(
                    "relative z-[1] h-11 shrink-0 whitespace-nowrap rounded-full px-3 text-[0.86rem] font-medium transition-[background-color,color,transform] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current active:scale-[0.97] xl:px-4 xl:text-[0.94rem]",
                    i === index
                      ? "text-[var(--ground)]"
                      : "hover:bg-[color-mix(in_srgb,var(--ink)_12%,transparent)]",
                  )}
                >
                  {s.title}
                </button>
              ))}
              <Glide on={index} className="rounded-full bg-[var(--ink)]" />
            </div>

            <div
              ref={(el) => {
                tracks.current[app] = el;
              }}
              onPointerDown={free}
              onTouchStart={free}
              onWheel={free}
              onKeyDown={free}
              onScroll={(e) => {
                const at = e.currentTarget.scrollLeft / e.currentTarget.clientWidth;
                if (heading.current !== null) {
                  if (Math.abs(at - heading.current) < 0.02) free();
                  return;
                }
                const i = Math.round(at);
                if (i !== index && shots[i]) onIndex(i);
              }}
              className="absolute inset-x-0 bottom-0 top-[8.4rem] flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none] lg:top-[5.4rem] [&::-webkit-scrollbar]:hidden"
            >
              {shots.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  tabIndex={i === index ? 0 : -1}
                  aria-label={`Open ${app}: ${s.title}, full size`}
                  data-testid={`shot-${app.toLowerCase()}-${i + 1}`}
                  onClick={() => setOpen(i)}
                  className={cn(
                    "stage-slide flex h-full w-full shrink-0 cursor-zoom-in snap-center items-start overflow-hidden px-6 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-current lg:px-8",
                    s.phone ? "gap-3.5 sm:justify-center sm:gap-6 lg:gap-8" : "pr-0 sm:pr-6 lg:pr-8",
                  )}
                >
                  {s.images.map((img, n) => (
                    <motion.span
                      key={img.src}
                      custom={{ ...move, n }}
                      variants={i === 0 ? arrive : undefined}
                      className={
                        s.phone
                          ? "block w-[11rem] shrink-0 sm:w-[min(14.4rem,30%)] lg:w-[min(30%,max(12.5rem,calc((var(--stage)-5.4rem)*0.55)))]"
                          : "block h-full w-full sm:h-auto"
                      }
                    >
                      <Screen
                        {...img}
                        phone={s.phone}
                        eager={i === 0}
                        sizes={s.phone ? PHONE : WIDE}
                        className={
                          s.phone
                            ? "h-auto w-full rounded-[30px] border-[5px] border-[#08130D] bg-[#08130D] sm:rounded-[34px] sm:border-[6px]"
                            : "h-full w-full rounded-tl-2xl object-cover object-[62%_0] sm:h-auto sm:rounded-2xl"
                        }
                      />
                    </motion.span>
                  ))}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="lg:hidden">
        <div role="group" aria-label={`${app} screens`} className="relative isolate flex gap-2">
          {shots.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={s.title}
              aria-pressed={i === index}
              onClick={() => go(i)}
              className="flex h-11 flex-1 items-center"
            >
              <span className="h-1 w-full rounded-full bg-foreground opacity-25" />
            </button>
          ))}
          <Glide on={`${app} ${index}`} className="top-5 h-1 rounded-full bg-foreground" />
        </div>
        <Swap
          id={`${app} ${index}`}
          move={{ x: step.x, y: 0 }}
          paneClassName="min-h-[4.4rem] text-base leading-snug sm:min-h-[2.8rem]"
        >
          <p>
            <span className="font-medium">{shots[index].title}.</span>{" "}
            <span className="text-muted-foreground">{shots[index].detail}</span>
          </p>
        </Swap>
      </div>

      {open !== null && (
        <Lightbox
          app={app}
          shots={shots}
          index={open}
          onIndex={setOpen}
          onClose={() => {
            setOpen(null);
            go(open);
          }}
        />
      )}
    </div>
  );
}

const pace = (): ScrollBehavior => (calm() ? "auto" : "smooth");

function StepButton({
  label,
  className,
  ...rest
}: { label: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "grid h-11 w-11 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30",
        className,
      )}
      {...rest}
    />
  );
}

/** Full-size view. On a narrow screen the image keeps a readable width and pans. */
function Lightbox({
  app,
  shots,
  index,
  onIndex,
  onClose,
}: {
  app: string;
  shots: Shot[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const shot = shots[index];
  const step = (by: number) => {
    const next = index + by;
    if (next >= 0 && next < shots.length) onIndex(next);
  };

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      dialog?.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={`${app} screens`}
      data-testid="lightbox"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-background p-0 text-foreground backdrop:bg-black/80"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="truncate text-sm">
            {app} <span className="text-muted-foreground">· {shot.title}</span>
          </p>
          <div className="flex shrink-0 items-center gap-1.5">
            <StepButton label="Previous screen" onClick={() => step(-1)} disabled={index === 0}>
              <ChevronLeft className="h-4 w-4" />
            </StepButton>
            <StepButton label="Next screen" onClick={() => step(1)} disabled={index === shots.length - 1}>
              <ChevronRight className="h-4 w-4" />
            </StepButton>
            <StepButton label="Close" onClick={onClose} className="ml-2" data-testid="lightbox-close">
              <X className="h-4 w-4" />
            </StepButton>
          </div>
        </div>
        <div
          key={index}
          onClick={(e) => e.target === e.currentTarget && onClose()}
          className="flex min-h-0 flex-1 items-center overflow-auto px-4 duration-300 animate-in fade-in sm:px-6"
        >
          <div className="m-auto flex h-full items-center gap-4 sm:gap-8">
            {shot.images.map((img) => (
              <Screen
                key={img.src}
                {...img}
                phone={shot.phone}
                eager
                sizes={shot.phone ? "480px" : "2400px"}
                className={cn(
                  "border border-foreground/10",
                  shot.phone
                    ? "h-full max-h-[844px] w-auto max-w-none rounded-[28px]"
                    : "h-auto max-h-full w-auto min-w-[56rem] max-w-full rounded-xl sm:min-w-0",
                )}
              />
            ))}
          </div>
        </div>
        <p className="mx-auto max-w-2xl px-4 py-4 text-center text-[0.8rem] leading-relaxed text-muted-foreground sm:px-6">
          {shot.detail}
        </p>
      </div>
    </dialog>
  );
}
