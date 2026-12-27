import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { calm } from "@/lib/go";
import { rise } from "@/lib/motion";

/**
 * A row that opens and closes smoothly, and can be turned round half way. It is a
 * real <details>, so the browser still finds text in a closed one and opens it.
 */
export function Fold({ head, children, className }: { head: ReactNode; children: ReactNode; className?: string }) {
  const box = useRef<HTMLDetailsElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const moving = useRef<Animation | null>(null);
  // Where it is headed. `open` itself stays on until it has finished closing.
  const [on, setOn] = useState(false);

  const turn = (e: MouseEvent) => {
    const details = box.current!;
    const el = body.current!;
    if (calm()) return;
    e.preventDefault();
    const from = details.open ? el.offsetHeight : 0;
    const opening = !on;
    moving.current?.cancel();
    details.open = true;
    const full = el.scrollHeight;
    const to = opening ? full : 0;
    moving.current = el.animate(
      [
        { height: `${from}px`, opacity: from / full },
        { height: `${to}px`, opacity: opening ? 1 : 0 },
      ],
      { duration: Math.min(560, 280 + full * 0.8), easing: "cubic-bezier(0.3, 0.75, 0.15, 1)" },
    );
    moving.current.onfinish = () => {
      moving.current = null;
      if (!opening) details.open = false;
    };
    if (opening && !from) [...el.querySelectorAll("li")].forEach((li, i) => rise(li, 50 + i * 40, 10));
    setOn(opening);
  };

  return (
    <details
      ref={box}
      data-on={on || undefined}
      onToggle={() => !moving.current && setOn(box.current!.open)}
      className={className}
    >
      <summary onClick={turn} className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        {head}
      </summary>
      <div ref={body} className="overflow-hidden">
        {children}
      </div>
    </details>
  );
}
