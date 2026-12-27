import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { Navigate, useLocation } from "react-router-dom";
import { AppIcon } from "@/components/site/AppIcon";
import { AppLink } from "@/components/site/AppLink";
import { Field } from "@/components/site/Field";
import { Say } from "@/components/site/Say";
import { heading, Shell, wide } from "@/components/site/Shell";
import { Status } from "@/components/site/Status";
import { apps, countWord, findApp, type App } from "@/data/catalogue";
import { calm, reshape, useGo } from "@/lib/go";
import { useArrival } from "@/lib/motion";
import { useTitle } from "@/lib/title";
import { cn } from "@/lib/utils";

const views = [
  { id: "glass", label: "In the glass" },
  { id: "list", label: "As a list" },
] as const;
type View = (typeof views)[number]["id"];

/** With fewer than this, finding one by eye is quicker than typing. */
const ENOUGH_TO_SEARCH = 9;

const matches = ({ product, detail }: App, words: string) =>
  [product.name, product.tagline, detail?.kind ?? "", ...product.tags].join(" ").toLowerCase().includes(words);

/** What stays when the view changes: the words, and every app. (The glass itself would cover them.) */
const kept = () =>
  [...document.querySelectorAll<HTMLElement>("main [data-side], main [data-app]:not([data-app=all])")].map(
    (el): [string, HTMLElement] => [el.dataset.app ? `app-${el.dataset.app}` : "side", el],
  );

/** Every app in one glass, or as a plain list. */
export default function Apps() {
  const { hash } = useLocation();
  // Until December 2026 each app was a place on this page, as in /apps#kinetiq.
  const moved = findApp(hash.slice(1));
  return moved ? <Navigate to={`/apps/${moved.slug}`} replace /> : <All />;
}

function All() {
  // The field moves under the pointer, so a reader who asked for less motion starts with the list.
  const [view, setView] = useState<View>(() => (calm() ? "list" : "glass"));
  const [near, setNear] = useState<App | null>(null);
  const [typed, setTyped] = useState("");
  const go = useGo();
  useTitle("Apps");

  const words = typed.trim().toLowerCase();
  const hits = useMemo(() => (words ? apps.filter((a) => matches(a, words)) : apps), [words]);
  const found = useMemo(() => (words ? new Set(hits.map((a) => a.slug)) : undefined), [words, hits]);
  useEffect(() => setNear(null), [view, words]);

  const hint = words
    ? hits.length
      ? `${hits.length} of ${apps.length}`
      : "Nothing by that name."
    : "Built on my own time.";

  return (
    <Shell>
      <main
        className={cn(
          wide,
          "grid items-center gap-x-14 gap-y-10 pt-4 lg:grid-cols-[19rem_minmax(0,1fr)]",
          view === "glass" ? "lg:min-h-[min(40rem,calc(100svh-7rem))]" : "lg:items-start",
        )}
      >
        <div data-side className={cn("min-w-0", view === "list" && "lg:sticky lg:top-8 lg:mt-4")}>
          <h1 data-rise className={cn(heading, "sm:text-[2rem]")} aria-live="polite">
            <Say>{near ? near.product.name : `${countWord} apps`}</Say>
          </h1>
          <Say className="mt-2 min-h-[3.1rem] text-[1.05rem] leading-snug text-muted-foreground">
            {near ? near.product.tagline : hint}
          </Say>
          {apps.length >= ENOUGH_TO_SEARCH && (
            <label className="mt-4 flex h-11 items-center gap-2.5 rounded-full border border-foreground/20 px-4 transition-colors duration-300 focus-within:border-foreground">
              <Search aria-hidden className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="sr-only">Find an app</span>
              <input
                type="search"
                value={typed}
                placeholder="Find an app"
                onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && words && hits[0]) go(`/apps/${hits[0].slug}`, hits[0].slug);
                }}
                className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
              />
            </label>
          )}
          <div role="group" aria-label="Show the apps" data-rise className="relative mt-4 inline-grid grid-cols-2 rounded-full bg-secondary p-1">
            <i
              aria-hidden
              className={cn(
                "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-card shadow-sm transition-transform duration-500 ease-glide",
                view === "list" && "translate-x-full",
              )}
            />
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                aria-pressed={v.id === view}
                onClick={() => v.id !== view && reshape(kept, () => setView(v.id))}
                className={cn(
                  "relative h-11 rounded-full px-4 text-[0.9rem] font-medium transition-colors duration-300",
                  v.id !== view && "text-muted-foreground hover:text-foreground",
                )}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {view === "glass" ? (
          <div
            role="group"
            aria-label="All apps"
            data-app="all"
            className="lens mx-auto [--rim-width:0.95rem] [--s:min(22rem,calc(100vw-2.5rem))] [--stand:9rem] sm:[--s:30rem] lg:[--rim-width:1.4rem] lg:[--s:min(34rem,calc(100svh-9rem))]"
          >
            <Field items={apps} found={found} onNear={setNear} />
          </div>
        ) : (
          <List items={hits} />
        )}
      </main>
    </Shell>
  );
}

function List({ items }: { items: App[] }) {
  const list = useRef<HTMLUListElement>(null);
  useArrival(list);
  return (
    <ul ref={list} aria-label="All apps" className="border-b border-border lg:mt-4">
      {items.map((app) => (
        <li key={app.slug} className="border-t border-border">
          <AppLink
            to={`/apps/${app.slug}`}
            app={app.slug}
            data-testid={`list-${app.slug}`}
            className="app group/row grid grid-cols-[auto_1fr_auto] items-center gap-x-5 py-4"
          >
            <AppIcon app={app} className="[--s:3.25rem]" />
            <span data-rise className="min-w-0">
              <span className="block text-[1.05rem] font-medium">{app.product.name}</span>
              <span className="block text-pretty text-[0.95rem] leading-snug text-muted-foreground transition-colors duration-300 group-hover/row:text-foreground">
                {app.product.tagline}
              </span>
            </span>
            <span data-rise className="hidden text-[0.9rem] text-muted-foreground sm:block">
              <Status app={app} fallback={app.detail?.kind ?? app.product.kicker} />
            </span>
          </AppLink>
        </li>
      ))}
    </ul>
  );
}
