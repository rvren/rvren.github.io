import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { art } from "@/components/art/apps";
import { AppIcon, hueOf, Mark } from "@/components/site/AppIcon";
import { AppLink } from "@/components/site/AppLink";
import { Email } from "@/components/site/Email";
import { Screens } from "@/components/site/Screens";
import { Sections } from "@/components/site/Sections";
import { heading, outline, quiet, round, Shell, wide } from "@/components/site/Shell";
import { Status } from "@/components/site/Status";
import { Tile } from "@/components/site/Tile";
import { apps, findApp, type App } from "@/data/catalogue";
import type { ProductLink } from "@/data/projects";
import type { Way } from "@/lib/go";
import { useTitle } from "@/lib/title";
import { cn } from "@/lib/utils";

const SHOWN = 6;
const parts = [
  { id: "screens", label: "Screens" },
  { id: "solves", label: "What it solves" },
  { id: "works", label: "How it works" },
  { id: "know", label: "Good to know" },
  { id: "more", label: "More" },
];

/** Everything about one app. What it does not have yet is left out, so a new one can start small. */
export default function AppPage() {
  const app = findApp(useParams().slug);
  return app ? <Page key={app.slug} app={app} /> : <Navigate to="/apps" replace />;
}

function Page({ app }: { app: App }) {
  const { product, detail } = app;
  useTitle(product.name);
  const at = apps.indexOf(app);
  const beside = (by: number) => apps[(at + by + apps.length) % apps.length];
  const more = Array.from({ length: Math.min(SHOWN, apps.length - 1) }, (_, i) => beside(i + 1));
  const facts = [
    ...(detail?.facts ?? []),
    ...(product.tags.length ? [{ label: "Built with", value: product.tags.join(", ") }] : []),
  ];

  return (
    <Shell>
      <main className={wide}>
        <div className="flex items-center justify-between">
          <AppLink to="/apps" app={app.slug} data-testid="all-apps" className={cn(quiet, "flex h-11 items-center gap-2 text-[0.9rem]")}>
            <ArrowLeft data-go="left" className="h-4 w-4" strokeWidth={1.75} />
            All apps
          </AppLink>
          <div className="flex gap-2">
            <Beside app={beside(-1)} way="back" label="Previous app" testId="previous-app">
              <ArrowLeft data-go="left" className="h-4 w-4" strokeWidth={1.75} />
            </Beside>
            <Beside app={beside(1)} way="on" label="Next app" testId="next-app">
              <ArrowRight data-go="right" className="h-4 w-4" strokeWidth={1.75} />
            </Beside>
          </div>
        </div>

        <header className="grid items-end gap-x-16 gap-y-7 pb-9 pt-6 md:grid-cols-[1fr_1.05fr]">
          <div>
            <AppIcon app={app} className="[--s:5.25rem]" />
            <h1 data-rise className="mt-6 text-[2.5rem] font-medium leading-[1.05] tracking-[-0.035em] sm:text-[2.9rem]">
              {product.name}
            </h1>
            <p data-rise className="mt-2 text-balance text-[1.1rem] leading-snug text-muted-foreground">{product.tagline}</p>
          </div>
          <div>
            <p data-rise className="text-pretty leading-relaxed">{product.description}</p>
            {product.links.length > 0 && (
              <div data-rise style={hueOf(app)} className="mt-5 flex flex-wrap gap-2.5">
                {product.links.map((l, i) => (
                  <Action key={l.label} link={l} slug={app.slug} main={i === 0} />
                ))}
              </div>
            )}
            <p data-rise className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.9rem] text-muted-foreground">
              <span>{detail?.kind ?? product.kicker}</span>
              <Status app={app} note />
            </p>
          </div>
        </header>

        {detail && <Sections items={parts} />}
        {detail && (
          <div id="screens" className="scroll-mt-24 pt-6">
            <Screens name={product.name} detail={detail} />
          </div>
        )}

        <div className="mt-24 space-y-24">
          {detail && (
            <section id="solves" className="scroll-mt-24">
              <h2 data-rise className={heading}>What it solves</h2>
              <ul className="mt-7 grid gap-x-8 gap-y-12 md:grid-cols-3">
                {detail.useCases.map((u, i) => (
                  <li key={u.problem} data-rise>
                    <Tile
                      // An app without drawings yet has its mark there.
                      art={
                        art[product.name]?.[i] ?? (
                          <svg x="110" y="42" width="180" height="180">
                            <Mark app={app} />
                          </svg>
                        )
                      }
                      hue={hueOf(app)}
                      title={u.problem}
                    >
                      <p className="mt-3 text-pretty text-[0.97rem] leading-relaxed text-muted-foreground">{u.answer}</p>
                    </Tile>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {detail && (
            <section id="works" className="scroll-mt-24">
              <h2 data-rise className={heading}>How it works</h2>
              <ul className="mt-7 grid gap-3 md:grid-cols-2">
                {detail.highlights.map((h) => (
                  <li key={h} data-rise className="text-pretty rounded-[1.6rem] bg-card px-7 py-6 leading-relaxed">
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {facts.length > 0 && (
            <section id="know" className="grid scroll-mt-24 gap-x-14 gap-y-5 md:grid-cols-[1fr_2fr]">
              <h2 data-rise className={heading}>Good to know</h2>
              <dl className="border-b border-border">
                {facts.map((f) => (
                  <div key={f.label} data-rise className="flex gap-5 border-t border-border py-3.5 leading-normal">
                    <dt className="w-[6.5rem] shrink-0 text-muted-foreground sm:w-40">{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section id="more" className="scroll-mt-24">
            <div data-rise className="flex items-center justify-between gap-5">
              <h2 className={heading}>More apps</h2>
              <AppLink to="/apps" data-testid="more-all" className={outline}>
                All apps
              </AppLink>
            </div>
            <ul className="mt-8 grid grid-cols-3 gap-x-2 gap-y-8 sm:grid-cols-6">
              {more.map((a) => (
                <li key={a.slug} data-rise>
                  <AppLink
                    to={`/apps/${a.slug}`}
                    app={a.slug}
                    data-testid={`more-${a.slug}`}
                    className="app flex flex-col items-center gap-3 rounded-2xl outline-none"
                  >
                    <AppIcon app={a} className="[--s:4.5rem] sm:[--s:5rem]" />
                    <span className="text-[0.875rem] font-medium">{a.product.name}</span>
                  </AppLink>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </Shell>
  );
}

function Beside({
  app,
  way,
  label,
  testId,
  children,
}: {
  app: App;
  way: Way;
  label: string;
  testId: string;
  children: ReactNode;
}) {
  return (
    <AppLink
      to={`/apps/${app.slug}`}
      app={app.slug}
      way={way}
      aria-label={`${label}, ${app.product.name}`}
      title={app.product.name}
      data-testid={testId}
      className={round}
    >
      {children}
    </AppLink>
  );
}

function Action({ link, slug, main }: { link: ProductLink; slug: string; main: boolean }) {
  const external = link.href.startsWith("http");
  const props = {
    "data-testid": `product-${slug}-${link.label}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    className: main
      ? "press solid inline-flex h-11 items-center gap-2 rounded-full px-6 text-[0.95rem] font-medium"
      : outline,
    children: (
      <>
        {link.label}
        <ArrowUpRight data-go="out" className="h-4 w-4" strokeWidth={1.75} />
      </>
    ),
  };
  if (link.internal) return <Link to={link.href} {...props} />;
  if (link.href.startsWith("mailto:")) {
    const { "data-testid": testId, ...rest } = props;
    return <Email href={link.href} testId={testId} place="left-0 top-full mt-2 origin-top-left" {...rest} />;
  }
  return (
    <a
      href={link.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      {...props}
    />
  );
}
