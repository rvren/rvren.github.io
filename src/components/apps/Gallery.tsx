import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Shot } from "@/data/apps";
import { cn } from "@/lib/utils";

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

/**
 * An app's screens: one large stage that swipes or scrolls sideways, with every
 * caption visible under it on a wide window and one at a time on a phone. A
 * screen opens full size in a dialog.
 */
export function Gallery({
  app,
  shots,
  eager,
}: {
  app: string;
  shots: Shot[];
  eager?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const last = shots.length - 1;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: Math.min(Math.max(i, 0), last) * el.clientWidth,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-[22px] border border-border bg-card sm:rounded-[28px]">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.13]"
          style={{
            background:
              "radial-gradient(90% 80% at 50% 0%, var(--brand), transparent 72%)",
          }}
        />
        <div
          ref={track}
          onScroll={(e) =>
            setActive(
              Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth),
            )
          }
          className="relative flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {shots.map((s, i) => (
            <button
              key={s.title}
              type="button"
              tabIndex={i === active ? 0 : -1}
              aria-label={`Open ${app}: ${s.title}, full size`}
              data-testid={`shot-${app.toLowerCase()}-${i + 1}`}
              onClick={() => setOpen(i)}
              className="w-full shrink-0 cursor-zoom-in snap-center p-3 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground sm:p-8 lg:p-12"
            >
              <span className="flex aspect-[16/10] items-center justify-center gap-3 sm:gap-6 lg:gap-10">
                {s.images.map((img, n) => (
                  <Screen
                    key={img.src}
                    {...img}
                    phone={s.phone}
                    eager={eager && i === 0}
                    sizes={
                      s.phone
                        ? "(min-width: 1024px) 300px, 30vw"
                        : "(min-width: 1152px) 1054px, 94vw"
                    }
                    className={cn(
                      "w-auto max-w-full border border-foreground/10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)]",
                      s.phone
                        ? "h-full rounded-[14px] sm:rounded-[26px] lg:rounded-[34px]"
                        : "h-full rounded-[10px] sm:rounded-2xl",
                      n > 2 && "hidden",
                    )}
                  />
                ))}
              </span>
            </button>
          ))}
        </div>
        <span
          aria-hidden
          className="pointer-events-none absolute right-5 top-5 hidden h-8 w-8 place-items-center rounded-full bg-background/70 text-foreground/80 backdrop-blur lg:grid"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Phones: the caption of the screen in view */}
      <div className="mt-4 sm:hidden">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium">{shots[active].title}</p>
          <div className="flex shrink-0 items-center gap-1">
            <StepButton label="Previous screen" onClick={() => go(active - 1)} disabled={active === 0}>
              <ChevronLeft className="h-4 w-4" />
            </StepButton>
            <span className="w-9 text-center font-mono text-[0.68rem] text-muted-foreground">
              {active + 1}/{shots.length}
            </span>
            <StepButton label="Next screen" onClick={() => go(active + 1)} disabled={active === last}>
              <ChevronRight className="h-4 w-4" />
            </StepButton>
          </div>
        </div>
        <p className="mt-1 min-h-[3.9rem] text-[0.8rem] leading-relaxed text-muted-foreground">
          {shots[active].detail}
        </p>
      </div>

      {/* Wider windows: every caption, side by side */}
      <ol
        className="mt-6 hidden gap-5 sm:grid"
        style={{ gridTemplateColumns: `repeat(${shots.length}, minmax(0, 1fr))` }}
      >
        {shots.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              aria-current={i === active}
              onClick={() => go(i)}
              className="group flex h-full w-full flex-col items-stretch justify-start rounded-sm text-left"
            >
              <span
                className="block h-px w-full shrink-0 transition-colors"
                style={{
                  background: i === active ? "var(--brand)" : "hsl(var(--border))",
                  boxShadow: i === active ? "0 0 0 0.5px var(--brand)" : undefined,
                }}
              />
              <span
                className={cn(
                  "mt-3 block text-[0.82rem] font-medium transition-colors",
                  i === active
                    ? "text-foreground"
                    : "text-muted-foreground group-hover:text-foreground",
                )}
              >
                {s.title}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                {s.detail}
              </span>
            </button>
          </li>
        ))}
      </ol>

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
        "grid h-9 w-9 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-foreground hover:text-background disabled:pointer-events-none disabled:opacity-30",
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
          className="flex min-h-0 flex-1 items-center overflow-auto px-4 sm:px-6"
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
