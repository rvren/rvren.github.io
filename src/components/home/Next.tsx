import { cn } from "@/lib/utils";

/** Where the next app will be: its icon as a drawing, before it is made. `className` sets --s. */
export function Next({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={cn("next", className)}>
      <circle cx="50" cy="50" r="48" pathLength="96" strokeDasharray="1.6 1.6" />
      <circle cx="50" cy="50" r="38.5" pathLength="80" strokeDasharray="1.2 1.8" />
      <path d="M50 -5V105M-5 50H105" strokeOpacity="0.4" />
      <path d="M50 40v20M40 50h20" className="plus" />
    </svg>
  );
}
