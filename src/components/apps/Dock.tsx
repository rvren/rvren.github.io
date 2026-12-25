import { useEffect, useState } from "react";
import type { Product } from "@/data/projects";
import { brandStyle } from "@/components/home/parts";
import { cn } from "@/lib/utils";

/**
 * The home page's shelf, following along: a small row of app icons that shows
 * which app is on screen and jumps to the others. It stays out of the way until
 * the first app is reached.
 */
export function Dock({ items }: { items: { slug: string; product: Product }[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [reading, setReading] = useState(false);

  useEffect(() => {
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target.id);
          else seen.delete(e.target.id);
        }
        setActive(items.find((i) => seen.has(i.slug))?.slug ?? null);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const i of items) {
      const el = document.getElementById(i.slug);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);

  // On a small screen the bar would cover the text, so it leaves while scrolling down
  // and comes back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const moved = window.scrollY - last;
      if (Math.abs(moved) < 8) return;
      last = window.scrollY;
      setReading(moved > 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Jump to an app"
      aria-hidden={active === null}
      className={cn(
        "fixed inset-x-0 bottom-4 z-40 mx-auto flex w-fit items-end gap-1 rounded-[20px] border border-border bg-card/85 px-2 pb-1.5 pt-2 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.5)] backdrop-blur transition-[opacity,transform] duration-300",
        active === null && "pointer-events-none translate-y-4 opacity-0",
        reading &&
          "max-lg:pointer-events-none max-lg:translate-y-4 max-lg:opacity-0 focus-within:max-lg:pointer-events-auto focus-within:max-lg:translate-y-0 focus-within:max-lg:opacity-100",
      )}
    >
      {items.map(({ slug, product }) => (
        <a
          key={slug}
          href={`#${slug}`}
          aria-label={product.name}
          tabIndex={active === null ? -1 : undefined}
          aria-current={slug === active ? "true" : undefined}
          title={product.name}
          style={brandStyle(product)}
          className="group flex flex-col items-center gap-1 rounded-xl px-1"
        >
          <img
            src={product.icon}
            alt=""
            width={32}
            height={32}
            className={cn(
              "h-8 w-8 rounded-[9px] transition-[opacity,transform] duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100",
              slug === active ? "opacity-100" : "opacity-50",
            )}
          />
          <span
            className={cn(
              "h-1 w-1 rounded-full transition-opacity",
              slug === active ? "opacity-100" : "opacity-0",
            )}
            style={{ background: "var(--brand)" }}
          />
        </a>
      ))}
    </nav>
  );
}
