import { Fragment, useEffect, useRef, useState, type PointerEvent } from "react";
import { drawn, groups, type Tool } from "@/data/tools";
import { calm } from "@/lib/go";
import { cn } from "@/lib/utils";
import { Used } from "./Used";

const N = groups.length;
const STEP = 360 / N;
const wrap = (v: number, n: number) => ((v % n) + n) % n;
const polar = (turn: number, r: number) => {
  const a = ((turn - 90) * Math.PI) / 180;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r };
};

/** Where the i-th of n sits in the middle of the glass, as parts of its radius, and how large. */
function inFocus(i: number, n: number) {
  if (n === 1) return { x: 0, y: 0, size: 1 };
  if (n <= 5) return { ...polar((i * 360) / n + (n === 2 ? 90 : n === 4 ? 45 : 0), 0.29), size: 0.74 };
  if (i === 0) return { x: 0, y: 0, size: 0.58 };
  if (n <= 9) return { ...polar(((i - 1) * 360) / (n - 1), 0.42), size: 0.58 };
  if (i < 6) return { ...polar((i - 1) * 72, 0.28), size: 0.5 };
  return { ...polar(((i - 6) * 360) / (n - 6) + 20, 0.56), size: 0.5 };
}

/** Out of focus: small, by the rim, under the name of its group. */
function outOfFocus(i: number, n: number, turn: number) {
  const row = Math.floor(i / 5);
  const here = Math.min(5, n - row * 5);
  return { ...polar(turn + ((i % 5) - (here - 1) / 2) * 6.6, 0.9 - row * 0.085), size: 0.2 };
}

/**
 * A lens whose ring is turned to a group of tools: by dragging it, or from the list.
 * What belongs to the group comes into focus, and the rest waits by the rim.
 */
export function Ring() {
  // Until it is scrolled to, nothing is in focus. Then it turns to the first group.
  const [ready, setReady] = useState(calm);
  const [angle, setAngle] = useState(ready ? 0 : 2 * STEP);
  const [held, setHeld] = useState(false);
  const [on, setOn] = useState<Tool | null>(null);
  const grip = useRef<{ id: number; from: number; start: number; moved: boolean } | null>(null);
  const at = wrap(Math.round(-angle / STEP), N);
  const lens = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ready) return;
    const see = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setAngle(0);
        setReady(true);
      },
      { threshold: 0.45 },
    );
    see.observe(lens.current!);
    return () => see.disconnect();
  }, [ready]);

  const turnTo = (g: number) => {
    const by = wrap(g - at + N / 2, N) - N / 2;
    setReady(true);
    setAngle((Math.round(angle / STEP) - Math.round(by)) * STEP);
    setOn(null);
  };
  const angleOf = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI + 90;
  };
  const lift = (e: PointerEvent<HTMLElement>) => {
    const { current: g } = grip;
    grip.current = null;
    setHeld(false);
    if (!g) return;
    if (g.moved) return setAngle((a) => Math.round(a / STEP) * STEP);
    // A click on the ring brings the name that is there to the top.
    const r = e.currentTarget.getBoundingClientRect();
    const out = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / (r.width / 2);
    if (e.type === "pointerup" && out > 0.8 && out < 1) turnTo(wrap(at + Math.round(angleOf(e) / STEP), N));
  };

  const mine = ready ? groups[at].tools.filter((t) => t.file) : [];
  return (
    <div className="mt-9 grid items-start gap-x-16 gap-y-4 lg:mt-4 lg:grid-cols-[1fr_29rem]">
      <div data-rise className="order-2 lg:order-1 lg:mt-5">
        <ul>
          {groups.map((g, i) => (
            <li key={g.name} className="border-t border-border first:border-0">
              <button
                type="button"
                aria-expanded={i === at}
                onClick={() => turnTo(i)}
                className={cn(
                  "flex h-11 w-full items-center text-left transition-colors duration-300",
                  i === at ? "font-medium" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {g.name}
              </button>
              <div className={cn("grid transition-[grid-template-rows,opacity] duration-500 ease-glide", i === at ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}>
                <div className="overflow-hidden" aria-hidden={i !== at}>
                  <p className="pb-4 pt-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {g.tools.map((t, k) => (
                      <Fragment key={t.name}>
                        {k > 0 && ", "}
                        <span className="named" data-on={on?.name === t.name || undefined} onPointerEnter={() => setOn(t)}>
                          {t.name}
                        </span>
                      </Fragment>
                    ))}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div data-rise className="order-1 lg:order-2">
        <div
          ref={lens}
          aria-hidden
          data-testid="ring"
          onPointerDown={(e) => {
            grip.current = { id: e.pointerId, from: angleOf(e), start: angle, moved: false };
          }}
          onPointerMove={(e) => {
            const { current: g } = grip;
            if (!g || g.id !== e.pointerId) return;
            const by = wrap(angleOf(e) - g.from + 180, 360) - 180;
            if (!g.moved && Math.abs(by) < 3) return;
            if (!g.moved) {
              g.moved = true;
              setReady(true);
              setHeld(true);
              setOn(null);
              e.currentTarget.setPointerCapture(e.pointerId);
            }
            g.from = angleOf(e);
            setAngle((a) => a + by);
          }}
          onPointerUp={lift}
          onPointerCancel={lift}
          className={cn(
            "lens dial mx-auto cursor-grab select-none [--rim-width:calc(var(--s)*0.0926)] [--s:min(27rem,calc(100vw-2.5rem))] [--stand:8rem]",
            held && "cursor-grabbing",
          )}
        >
          <svg
            viewBox="-216 -216 432 432"
            className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
            style={{ transform: `rotate(${angle}deg)`, transition: held ? "none" : "transform 0.9s cubic-bezier(0.25, 0.9, 0.25, 1)" }}
          >
            <defs>
              <path id="ring-path" d="M -192 0 A 192 192 0 0 1 192 0 A 192 192 0 0 1 -192 0" />
            </defs>
            {groups.map((g, i) => (
              <g key={g.name} transform={`rotate(${i * STEP})`} className={cn("transition-opacity duration-500", i === at ? "opacity-100" : "opacity-60")}>
                <text fontSize="13.5" fontWeight="500" textAnchor="middle" fill="currentColor">
                  <textPath href="#ring-path" startOffset="25%">
                    {g.name}
                  </textPath>
                </text>
                {[-0.5, -0.4, 0.4].map((k) => (
                  <line key={k} transform={`rotate(${k * STEP})`} y1="-206" y2={k === -0.5 ? -192 : -200} stroke="currentColor" strokeWidth="1" opacity="0.5" />
                ))}
              </g>
            ))}
          </svg>
          <span className="pane">
            {drawn.map((t) => {
              const g = groups.findIndex((x) => x.name === t.group);
              const own = mine.findIndex((x) => x.file === t.file);
              const mates = groups[g].tools.filter((x) => x.file);
              const spot =
                own >= 0
                  ? inFocus(own, mine.length)
                  : outOfFocus(mates.findIndex((x) => x.name === t.name), mates.length, (g - at) * STEP);
              const lit = own >= 0 && on?.file === t.file;
              return (
                <span
                  key={t.name}
                  className="tool"
                  data-own={own >= 0 || undefined}
                  onPointerEnter={() => own >= 0 && !held && setOn(mine[own])}
                  style={{
                    transform: `translate(calc(${spot.x.toFixed(4)} * var(--r)), calc(${spot.y.toFixed(4)} * var(--r))) scale(${spot.size * (lit ? 1.35 : 1)})`,
                    transitionDelay: `${lit || on ? 0 : Math.max(0, own) * 18}ms`,
                  }}
                >
                  <img src={`/logos/${t.file}`} alt="" draggable={false} className={cn("h-full w-full object-contain", t.flip && "flip")} />
                </span>
              );
            })}
            {ready && mine.length === 0 && (
              <span key={at} className="absolute inset-0 grid place-content-center gap-0.5 text-center text-[0.875rem] font-medium leading-tight">
                {groups[at].tools.map((t, i) => (
                  <span key={t.name} className="duration-700 animate-in fade-in slide-in-from-bottom-3 fill-mode-backwards" style={{ animationDelay: `${150 + i * 45}ms` }}>
                    {t.name}
                  </span>
                ))}
              </span>
            )}
          </span>
          <i className="absolute left-1/2 top-[-0.55rem] z-[2] h-[0.9rem] w-[3px] -translate-x-1/2 rounded-full bg-foreground" />
        </div>
        <Used
          tool={on}
          hint={
            <>
              Turn the ring, or <span className="hidden [@media(hover:hover)]:inline">point at</span>
              <span className="[@media(hover:hover)]:hidden">tap</span> a logo.
            </>
          }
          className="mt-6 justify-center"
        />
      </div>
    </div>
  );
}
