import type { App } from "@/data/catalogue";
import { activityFor } from "@/lib/activity";
import { hueOf } from "./AppIcon";

/** What is being worked on: from its commits, or set by hand while they do not show it yet. */
function statusOf({ product }: App) {
  const active = activityFor(product.name);
  if (active) {
    const n = active.lastFourWeeks;
    return { label: "Building now", note: `${n.toLocaleString("en-US")} ${n === 1 ? "commit" : "commits"} in the last 4 weeks.` };
  }
  if (!product.inProgress) return null;
  return { label: "In progress", note: product.progressNote ?? "The next version is being built." };
}

export function Status({ app, note, fallback = null }: { app: App; note?: boolean; fallback?: React.ReactNode }) {
  const status = statusOf(app);
  if (!status) return fallback;
  return (
    <>
      <span
        style={hueOf(app)}
        data-testid={`status-${app.slug}`}
        className="inline-flex h-8 items-center gap-2 whitespace-nowrap rounded-full bg-card px-3 text-[0.875rem] text-foreground"
      >
        <i aria-hidden data-live={status.label === "Building now" || undefined} className="mark live h-2 w-2 rounded-full bg-current" />
        {status.label}
      </span>
      {note && <span>{status.note}</span>}
    </>
  );
}
