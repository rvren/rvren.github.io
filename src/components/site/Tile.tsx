import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { Drawing } from "@/components/art/kit";
import { cn } from "@/lib/utils";

/** The thing turns a little towards the pointer, as if it were held. */
function turn(e: PointerEvent<HTMLDivElement>) {
  const { style } = e.currentTarget;
  const r = e.currentTarget.getBoundingClientRect();
  style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
  style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
}

/** A small thing of porcelain and glass, and what it is about below. */
export function Tile({
  art,
  hue,
  title,
  className,
  children,
}: {
  art: ReactNode;
  /** --glow and --ink. Without them, the site's own blue. */
  hue?: CSSProperties;
  title?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("tile", className)} style={hue}>
      <div className="stand" onPointerMove={turn}>
        <Drawing>{art}</Drawing>
      </div>
      {title && <h3 className="mt-6 text-balance text-[1.12rem] font-semibold leading-snug tracking-[-0.012em]">{title}</h3>}
      {children}
    </div>
  );
}
