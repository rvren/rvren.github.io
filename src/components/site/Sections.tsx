import { useEffect, useRef, useState } from "react";
import { calm } from "@/lib/go";

export type Section = { id: string; label: string };

/** A menu that floats over a long page: it says where the reader is, and goes to the rest. */
export function Sections({ items }: { items: Section[] }) {
  const [at, setAt] = useState(items[0].id);
  const bar = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  // The one that was asked for, until the reader scrolls on by hand.
  const asked = useRef<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      if (asked.current) return setAt(asked.current);
      // A section has begun once its top is in the upper part of the window. The short
      // ones at the end may never get there, so they begin a little before the page ends.
      const { innerHeight: high, scrollY } = window;
      let last = document.documentElement.scrollHeight - high - 4;
      let i = items.length - 1;
      for (; i > 0; i--) {
        const top = document.getElementById(items[i].id)?.getBoundingClientRect().top ?? Infinity;
        const start = Math.min(scrollY + top - high * 0.4, last);
        if (scrollY >= start) break;
        last = start - 90;
      }
      setAt(items[i].id);
    };
    const later = () => {
      frame ||= requestAnimationFrame(look);
    };
    const byHand = () => {
      asked.current = null;
    };
    const hands = ["wheel", "touchmove", "pointerdown", "keydown"];
    look();
    window.addEventListener("scroll", later, { passive: true });
    window.addEventListener("resize", later);
    hands.forEach((h) => window.addEventListener(h, byHand, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", later);
      window.removeEventListener("resize", later);
      hands.forEach((h) => window.removeEventListener(h, byHand));
    };
  }, [items]);

  // The pill slides to the section, and on a phone the menu follows it.
  useEffect(() => {
    const place = () => {
      const link = bar.current?.querySelector<HTMLElement>("[aria-current]");
      if (!link || !pill.current || !bar.current) return;
      pill.current.style.translate = `${link.offsetLeft}px 0`;
      pill.current.style.width = `${link.offsetWidth}px`;
      bar.current.scrollTo({
        left: link.offsetLeft - (bar.current.clientWidth - link.offsetWidth) / 2,
        behavior: calm() ? "auto" : "smooth",
      });
    };
    place();
    const size = new ResizeObserver(place);
    size.observe(bar.current!);
    // Its words change width when their font arrives.
    bar.current!.querySelectorAll("a").forEach((a) => size.observe(a));
    return () => size.disconnect();
  }, [at]);

  return (
    <nav aria-label="On this page" data-testid="sections" className="sections sticky top-3 z-30 mx-auto w-fit max-w-full">
      <div ref={bar} className="relative flex overflow-x-auto rounded-full p-1.5 [scrollbar-width:none]">
        <span ref={pill} aria-hidden className="absolute left-0 h-11 rounded-full bg-secondary transition-[translate,width] duration-500 ease-glide" />
        {items.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={id === at ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              asked.current = id;
              setAt(id);
              document.getElementById(id)?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" });
            }}
            className="relative flex h-11 shrink-0 items-center rounded-full px-4 text-[0.9rem] font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground aria-[current]:text-foreground sm:px-5"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
