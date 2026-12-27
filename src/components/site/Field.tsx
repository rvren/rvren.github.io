import { useEffect, useLayoutEffect, useMemo, useRef, type PointerEvent } from "react";
import type { App } from "@/data/catalogue";
import { fieldOf, seen, type Spot } from "@/lib/field";
import { calm } from "@/lib/go";
import { cn } from "@/lib/utils";
import { hueOf, Mark } from "./AppIcon";
import { AppLink } from "./AppLink";

const NOWHERE = { x: 0, y: 0 };
const clamp = (v: number, most: number) => Math.min(most, Math.max(-most, v));

/**
 * Every app in one glass, however many there are. The field follows the pointer (or
 * the finger), and what is near it swells while the rest draws in towards the rim.
 * `small` is the same thing as an icon: it is part of a link, and has no links in it.
 */
export function Field({
  items,
  small,
  found,
  onNear,
  className,
}: {
  items: App[];
  small?: boolean;
  /** Narrows it to some of the apps: the others fade, and the first of these comes to the middle. */
  found?: Set<string>;
  onNear?: (app: App | null) => void;
  className?: string;
}) {
  const box = useRef<HTMLSpanElement>(null);
  const shape = useMemo(() => fieldOf(items.length), [items.length]);
  // Kept out of React: it changes with every frame while the pointer moves.
  const live = useRef({
    at: { ...NOWHERE },
    to: { ...NOWHERE },
    pointer: { ...NOWHERE, on: 0, want: 0 },
    drag: null as null | { id: number; x: number; y: number; dx: number; dy: number; moved: boolean },
    touched: false,
    open: 0.35,
    frame: 0,
    last: 0,
    near: -1,
  }).current;

  const draw = (now: number) => {
    const el = box.current;
    if (!el) return;
    const dt = Math.min(48, now - live.last || 16);
    live.last = now;
    const ease = calm() ? 1 : 1 - Math.exp(-dt / 110);
    live.at.x += (live.to.x - live.at.x) * ease;
    live.at.y += (live.to.y - live.at.y) * ease;
    live.pointer.on += (live.pointer.want - live.pointer.on) * ease;
    live.open += (1 - live.open) * (calm() ? 1 : 1 - Math.exp(-dt / 170));

    const radius = el.clientWidth / 2;
    const size = shape.size * radius;
    // Names do not shrink with the glass, so on a phone fewer of them fit.
    const named = radius < 190 && items.length > 8 ? 0.86 : 0.7;
    // Moved with a finger, the one in the middle is the one meant.
    const aim = live.touched ? NOWHERE : live.pointer;
    let near = -1;
    let best = Infinity;
    const nodes = el.querySelectorAll<HTMLElement>("[data-spot]");
    shape.spots.forEach((spot, i) => {
      const node = nodes[i];
      if (!node) return;
      const { x, y, scale, swollen } = seen(spot, live.at, shape, live.pointer);
      const k = scale * (0.3 + 0.7 * live.open);
      node.style.transform = `translate(${x * live.open * radius}px, ${y * live.open * radius}px)`;
      node.style.zIndex = String(Math.round(k * 100));
      node.style.setProperty("--d", `${k * size}px`);
      // What only the pointer made large is too close together for names; the nearest shows its own.
      node.style.setProperty("--named", String(Math.min(1, Math.max(0, (k - swollen * 1.5 - named) / 0.14))));
      const d = Math.hypot(x - aim.x, y - aim.y);
      if (d < best && d * radius < Math.max(24, k * size * 0.62)) [near, best] = [i, d];
    });
    if (!live.pointer.want && !live.touched) near = -1;
    if (near !== live.near) {
      nodes[live.near]?.removeAttribute("data-near");
      nodes[near]?.setAttribute("data-near", "");
      live.near = near;
      onNear?.(items[near] ?? null);
    }

    const still =
      Math.hypot(live.to.x - live.at.x, live.to.y - live.at.y) < 0.0008 &&
      Math.abs(live.pointer.want - live.pointer.on) < 0.004 &&
      live.open > 0.998;
    live.frame = still ? 0 : requestAnimationFrame(draw);
    if (still) live.last = 0;
  };
  const drawing = useRef(draw);
  drawing.current = draw;
  const wake = () => {
    if (!live.frame) live.frame = requestAnimationFrame((t) => drawing.current(t));
  };

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    // Drawn before the page is shown, so an icon that travels here has a place to land.
    draw(performance.now());
    const watch = new ResizeObserver(wake);
    watch.observe(el);
    // As an icon it answers to the whole of the link it is in.
    const link = small ? el.closest("a") : null;
    link?.addEventListener("pointermove", follow);
    link?.addEventListener("pointerleave", leave);
    return () => {
      link?.removeEventListener("pointermove", follow);
      link?.removeEventListener("pointerleave", leave);
      watch.disconnect();
      cancelAnimationFrame(live.frame);
      live.frame = 0;
    };
  }, [shape]);

  // Searching brings the first match to the middle; clearing it goes back.
  useEffect(() => {
    const first = found ? items.findIndex((a) => found.has(a.slug)) : 0;
    live.to = first > 0 ? { ...shape.spots[first] } : { ...NOWHERE };
    live.pointer.want = 0;
    wake();
  }, [found, items, shape]);

  const place = (e: { clientX: number; clientY: number }) => {
    const r = box.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 };
  };
  const follow = (e: PointerEvent | globalThis.PointerEvent) => {
    const p = place(e);
    if (live.drag && e.pointerId === live.drag.id) {
      const [dx, dy] = [p.x - live.drag.x, p.y - live.drag.y];
      const far = Math.hypot(dx, dy) * (box.current!.clientWidth / 2);
      if (!live.drag.moved && far < 8) return;
      if (!live.drag.moved) box.current!.setPointerCapture(e.pointerId);
      live.drag = { id: e.pointerId, ...p, dx, dy, moved: true };
      live.touched = true;
      push(dx, dy);
      return wake();
    }
    if (e.pointerType === "touch") return;
    // The glass is round, and so is what counts as being over it.
    const over = Math.hypot(p.x, p.y) < 1;
    Object.assign(live.pointer, over ? { ...p, want: 1 } : { want: 0 });
    live.to = over ? { x: p.x * shape.reach * 0.45, y: p.y * shape.reach * 0.45 } : { ...NOWHERE };
    wake();
  };
  const push = (dx: number, dy: number) => {
    live.to = { x: clamp(live.to.x - dx * 1.15, shape.reach), y: clamp(live.to.y - dy * 1.15, shape.reach) };
  };
  const leave = () => {
    live.pointer.want = 0;
    if (!live.drag && !found) live.to = { ...NOWHERE };
    wake();
  };
  const lift = () => {
    const { drag } = live;
    if (!drag) return;
    if (drag.moved) {
      // It runs on a little, the way it was going, and settles on the nearest app.
      push(drag.dx * 5, drag.dy * 5);
      const from = (s: Spot) => Math.hypot(s.x - live.to.x, s.y - live.to.y);
      live.to = { ...shape.spots.reduce((a, b) => (from(b) < from(a) ? b : a)) };
      wake();
    }
    // Left for the click that may follow, which must not open an app after a drag.
    window.setTimeout(() => live.drag === drag && (live.drag = null), 60);
  };

  return (
    <span
      ref={box}
      className={cn("field pane", small && "pointer-events-none", className)}
      onPointerMove={small ? undefined : follow}
      onPointerLeave={small ? undefined : leave}
      onPointerDown={
        small
          ? undefined
          : (e) => {
              if (e.pointerType === "touch") live.drag = { id: e.pointerId, ...place(e), dx: 0, dy: 0, moved: false };
            }
      }
      onPointerUp={small ? undefined : lift}
      onPointerCancel={small ? undefined : lift}
      onClickCapture={(e) => {
        const link = box.current?.querySelectorAll<HTMLElement>("[data-spot]")[live.near];
        const dragged = live.drag?.moved;
        // A click opens the app that is picked out, also when it lands just beside it.
        // (No `detail` means it came from the keyboard, or from here.)
        const beside = e.detail > 0 && live.pointer.want && link && !link.contains(e.target as Node);
        if (!dragged && !beside) return;
        e.preventDefault();
        e.stopPropagation();
        if (!dragged) link?.click();
      }}
      onFocus={(e) => {
        const node = (e.target as HTMLElement).closest<HTMLElement>("[data-spot]");
        if (!node?.matches(":focus-visible")) return;
        live.to = { ...shape.spots[Number(node.dataset.spot)] };
        live.pointer.want = 0;
        onNear?.(items[Number(node.dataset.spot)]);
        wake();
      }}
    >
      {items.map((app, i) => {
        const inside = (
          <>
            <span data-app={small ? undefined : app.slug} className="dot">
              <Mark app={app} />
            </span>
            {!small && <span className="name">{app.product.name}</span>}
          </>
        );
        const shared = {
          "data-spot": i,
          className: cn("spot", found && !found.has(app.slug) && "faded"),
          style: hueOf(app),
        };
        return small ? (
          <span key={app.slug} {...shared}>
            {inside}
          </span>
        ) : (
          <AppLink key={app.slug} to={`/apps/${app.slug}`} app={app.slug} draggable={false} {...shared}>
            {inside}
          </AppLink>
        );
      })}
    </span>
  );
}
