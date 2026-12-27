import { useState, type CSSProperties } from "react";
import { Blocks } from "@/components/home/Blocks";
import { Next } from "@/components/home/Next";
import { Work } from "@/components/home/Work";
import { AppIcon } from "@/components/site/AppIcon";
import { AppLink } from "@/components/site/AppLink";
import { Field } from "@/components/site/Field";
import { Say } from "@/components/site/Say";
import { Shell, wide } from "@/components/site/Shell";
import { apps, front, PLACES, rest } from "@/data/catalogue";
import { line, profile } from "@/data/resume";
import { cn } from "@/lib/utils";

const icon = "[--s:4.25rem] sm:[--s:6.25rem] lg:[--s:6.75rem]";
const place =
  "app group flex min-w-0 flex-col items-center gap-3 rounded-2xl outline-none sm:gap-4";
const label = "whitespace-nowrap text-[0.875rem] font-medium leading-tight";

/** The light on the porcelain comes from where the pointer is. */
function light(e: React.PointerEvent) {
  const { style } = document.documentElement;
  style.setProperty("--lx", ((e.clientX / window.innerWidth - 0.5) * 1.7).toFixed(2));
  style.setProperty("--ly", Math.min(-0.25, (e.clientY / window.innerHeight - 0.75) * 1.5).toFixed(2));
}

/** A name, one line and the apps. Pointing at one says what it is; its page has the rest. */
export default function Home() {
  const [say, setSay] = useState(line);
  // The screens behind the glass are only for someone who can point at them.
  const [peek, setPeek] = useState(false);
  // Pointing at the way to all the apps lights every one of them.
  const [lit, setLit] = useState(false);

  return (
    <Shell home>
      <main>
        <section
          className={cn(
            wide,
            "grid content-center items-center gap-x-10 gap-y-11 pt-6 sm:gap-y-14 lg:min-h-[min(36rem,calc(100svh-8.5rem))] lg:grid-cols-[1fr_38rem] lg:pt-0",
          )}
        >
          <div data-rise>
            <h1 className="text-[2.1rem] font-medium leading-[1.08] tracking-[-0.035em] sm:text-[2.75rem]">
              {profile.shortName}
              <br />
              {profile.name.slice(profile.shortName.length + 1)}
            </h1>
            <Say className="mt-4 min-h-[3rem] max-w-[23rem] text-[1.05rem] leading-snug text-muted-foreground">
              {say}
            </Say>
            <AppLink
              to="/apps"
              data-testid="see-all"
              onPointerEnter={(e) => setLit(e.pointerType !== "touch")}
              onPointerLeave={() => setLit(false)}
              onFocus={() => setLit(true)}
              onBlur={() => setLit(false)}
              className="press build mt-4 inline-flex h-12 items-center gap-3.5 rounded-full pl-5 pr-6 text-[0.95rem] font-medium"
            >
              <Blocks />
              See everything I’ve built
            </AppLink>
          </div>

          <ul
            aria-label="Apps"
            data-lit={lit || undefined}
            onPointerMove={(e) => {
              if (e.pointerType === "touch") return;
              light(e);
              if (!peek) setPeek(true);
            }}
            onPointerLeave={() => setSay(line)}
            onBlur={() => setSay(line)}
            className="apps grid grid-cols-4 gap-x-1 gap-y-8 sm:gap-y-12"
          >
            {front.map((app, i) => (
              <li key={app.slug} data-rise style={{ "--i": i } as CSSProperties}>
                <AppLink
                  to={`/apps/${app.slug}`}
                  app={app.slug}
                  data-testid={`home-${app.slug}`}
                  onPointerEnter={() => setSay(app.product.tagline)}
                  onFocus={() => setSay(app.product.tagline)}
                  className={place}
                >
                  <AppIcon app={app} peek={peek || lit} className={icon} />
                  <span className={label}>{app.product.name}</span>
                </AppLink>
              </li>
            ))}
            {front.length < PLACES && rest.length === 0 && (
              <li
                data-rise
                aria-hidden
                data-testid="home-next"
                onPointerEnter={() => setSay("There is always a next one.")}
                className="flex flex-col items-center gap-3 sm:gap-4"
              >
                <Next className={icon} />
                <span className={cn(label, "text-muted-foreground")}>Next</span>
              </li>
            )}
            {rest.length > 0 && (
              <li data-rise>
                <AppLink
                  to="/apps"
                  app="all"
                  data-testid="home-all"
                  aria-label={`${rest.length} more. Open all ${apps.length} apps`}
                  onPointerEnter={() => setSay(`Open all ${apps.length} apps.`)}
                  onFocus={() => setSay(`Open all ${apps.length} apps.`)}
                  className={place}
                >
                  <span data-app="all" className={cn("lens", icon)}>
                    <Field items={rest} small />
                  </span>
                  <span className={label}>{rest.length} more</span>
                </AppLink>
              </li>
            )}
          </ul>
        </section>
        <Work />
      </main>
    </Shell>
  );
}
