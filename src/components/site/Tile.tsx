import type { CSSProperties, ReactNode } from "react";
import { Drawing } from "@/components/art/kit";
import { cn } from "@/lib/utils";

/** A soft field of colour with a drawing in it, and what it is about below. */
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
      <div className="art">
        <Drawing>{art}</Drawing>
      </div>
      {title && <h3 className="mt-6 text-balance text-[1.12rem] font-semibold leading-snug tracking-[-0.012em]">{title}</h3>}
      {children}
    </div>
  );
}
