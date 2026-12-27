import { useState, type CSSProperties } from "react";
import type { App } from "@/data/catalogue";
import { smallOf } from "@/lib/image";
import { cn } from "@/lib/utils";
import { marks } from "./marks";

export const hueOf = ({ product }: App) =>
  ({ "--glow": product.hue.glow, "--ink": product.hue.ink }) as CSSProperties;

/** The app's mark; its icon file while it has no mark of its own; or two characters of its name. */
export function Mark({ app, className }: { app: App; className?: string }) {
  const { name, icon } = app.product;
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn("mark", className)}>
      {marks[name] ??
        (icon ? (
          <image href={icon} x="24" y="24" width="52" height="52" />
        ) : (
          <text x="50" y="64" textAnchor="middle" fontSize="40" fontWeight="600" fill="currentColor">
            {name.split(" ").pop()?.slice(0, 2)}
          </text>
        ))}
    </svg>
  );
}

/**
 * An app as a glass set in porcelain. With `peek`, one of its screens shows through
 * the glass when the reader points at it. `data-app` is how a page change finds the
 * icon to carry over (see lib/go.ts).
 */
export function AppIcon({
  app,
  className,
  peek,
}: {
  app: App;
  /** Sets --s, the size. */
  className?: string;
  peek?: boolean;
}) {
  const [ready, setReady] = useState(false);
  const shot = app.detail?.shots[app.detail.glass ?? 0];
  return (
    <span data-app={app.slug} className={cn("lens", className)} style={hueOf(app)}>
      <span className="pane">
        {peek && shot && (
          <img
            src={smallOf(shot.images[0].src)}
            alt=""
            onLoad={() => setReady(true)}
            data-ready={ready || undefined}
            className="peek"
            style={{ objectPosition: shot.phone ? "50% 8%" : "50% 30%" }}
          />
        )}
        <Mark app={app} />
      </span>
    </span>
  );
}
