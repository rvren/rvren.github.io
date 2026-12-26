import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { calm, Glide, inTurn, STILL, Swap, type Move } from "@/components/apps/motion";
import { preload, Stage } from "@/components/apps/Stage";
import { StatusPill } from "@/components/home/Activity";
import { Footer } from "@/components/home/parts";
import { appDetails, appOrder, type AppDetail } from "@/data/apps";
import { products, type Product, type ProductLink } from "@/data/projects";
import { profile } from "@/data/resume";
import { cn } from "@/lib/utils";

type Item = { slug: string; product: Product; detail: AppDetail };

const place = (name: string) => (appOrder.indexOf(name) + 1 || Infinity);
const items: Item[] = products
  .flatMap((product) => {
    const detail = appDetails[product.name];
    return detail ? [{ slug: detail.slug, product, detail }] : [];
  })
  .sort((a, b) => place(a.product.name) - place(b.product.name));

const COUNT = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

const views = [
  { id: "solves", label: "What it solves" },
  { id: "works", label: "How it works" },
  { id: "facts", label: "Good to know" },
] as const;
type View = (typeof views)[number]["id"];

const placeOf = (slug: string) => items.findIndex((i) => i.slug === slug);
const viewOf = (id: View) => views.findIndex((v) => v.id === id);

/** `--name` is the app's colour for words and buttons on the page, by theme. */
const nameColour = "[--name:var(--light)] dark:[--name:var(--dark)]";
const lookOf = ({ look }: AppDetail) =>
  ({ "--ground": look.ground, "--ink": look.ink, "--light": look.light, "--dark": look.dark }) as CSSProperties;

/**
 * Every app, one at a time: pick a name and the screens, the words and the
 * colours all change in place. The app is in the address (/apps#kinetiq), so
 * any of them can be linked to.
 */
export default function Apps() {
  const { hash } = useLocation();
  const picked = items.find((i) => `#${i.slug}` === hash);
  const item = picked ?? items[0];
  const { slug, product, detail } = item;
  const [shot, setShot] = useState({ slug, index: 0 });
  const [view, setView] = useState<View>("solves");
  const top = useRef<HTMLDivElement>(null);
  // Another app starts at its first screen.
  const index = shot.slug === slug ? shot.index : 0;

  // What is on screen follows the way the picker runs: down the list on a wide
  // window, along the row of icons on a small one, and sideways between tabs.
  const [at, setAt] = useState({ slug, view, move: STILL });
  if (at.slug !== slug || at.view !== view) {
    const apps = Math.sign(placeOf(slug) - placeOf(at.slug));
    const tabs = Math.sign(viewOf(view) - viewOf(at.view));
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    setAt({
      slug,
      view,
      move: calm()
        ? STILL
        : !apps
          ? { x: tabs, y: 0 }
          : wide
            ? { x: 0, y: apps }
            : { x: apps, y: 0 },
    });
  }
  const { move } = at;

  useEffect(() => {
    const before = document.title;
    document.title = `${picked ? `${picked.product.name} · ` : ""}Apps · ${profile.name}`;
    return () => {
      document.title = before;
    };
  }, [picked]);

  // Once the page has settled, have the first screen of every app at hand, so that
  // switching is a move and not a wait. Not for a reader who asked to save data.
  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    const timer = window.setTimeout(() => items.forEach((i) => preload(i.detail.shots[0])), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  // Picked from the bar while reading further down: begin at the top of the new app.
  const toTop = () => {
    if (top.current && top.current.getBoundingClientRect().top < 0) {
      top.current.scrollIntoView({ block: "start" });
    }
  };

  return (
    <main
      ref={top}
      style={lookOf(detail)}
      className={cn(
        "mx-auto flex max-w-[90rem] flex-col px-4 pb-10 pt-20 sm:px-6 lg:grid lg:grid-cols-[18.5rem_minmax(0,1fr)] lg:gap-x-12 lg:px-12 lg:pb-7 xl:gap-x-14",
        nameColour,
      )}
    >
      <div className="contents lg:block">
        <h1 className="order-1 pb-1 text-[1.06rem] font-medium text-muted-foreground lg:pb-4 lg:pt-2">
          {COUNT[items.length] ?? items.length} apps, built on my own time
        </h1>
        <nav
          aria-label="Apps"
          className="sticky top-0 z-30 order-1 -mx-4 mb-2 flex justify-between bg-background/90 px-4 py-2.5 backdrop-blur sm:-mx-6 sm:justify-start sm:gap-3 sm:px-6 lg:relative lg:m-0 lg:block lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
        >
          {items.map((i) => {
            const on = i.slug === slug;
            const warm = () => !on && preload(i.detail.shots[0]);
            return (
              <Link
                key={i.slug}
                to={{ hash: i.slug }}
                replace
                aria-label={i.product.name}
                aria-current={on ? "true" : undefined}
                data-testid={`apps-index-${i.slug}`}
                style={lookOf(i.detail)}
                onPointerEnter={warm}
                onFocus={warm}
                onClick={toTop}
                className={cn(
                  "block rounded-xl transition-[color,transform] duration-300 ease-glide active:scale-[0.96] lg:active:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground lg:w-fit lg:rounded-md lg:py-[0.3rem] lg:font-display lg:text-[2.5rem] lg:leading-[1.1] lg:tracking-[-0.045em]",
                  nameColour,
                  on
                    ? "text-[color:var(--name)]"
                    : "text-muted-foreground hover:text-foreground lg:hover:translate-x-1",
                )}
              >
                <img
                  src={i.product.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-xl lg:hidden"
                />
                <span className="hidden lg:inline">{i.product.name}</span>
              </Link>
            );
          })}
          <Glide
            on={slug}
            className="rounded-xl ring-[3px] ring-[color:var(--name)] lg:-left-5 lg:h-2 lg:w-2 lg:translate-x-0 lg:translate-y-[calc(var(--y)+var(--h)/2-1px)] lg:rounded-full lg:bg-[var(--name)] lg:ring-0"
          />
        </nav>

        <section aria-labelledby="app-name" className="order-3 mt-5 lg:mt-6">
          <h2 id="app-name" className="sr-only">
            {product.name}
          </h2>
          <Swap id={slug} move={move} style={lookOf(detail)} paneClassName={nameColour}>
            <p className="max-w-[40rem] text-[1.04rem] leading-relaxed text-foreground/85">
              {product.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {product.links.map((l, n) => (
                <Action key={l.label} link={l} app={product.name} main={n === 0} />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-[0.95rem] text-muted-foreground">
              {detail.kind}
              <StatusPill product={product} />
            </div>
          </Swap>
        </section>
      </div>

      <div className="contents lg:block">
        <div className="order-2">
          <Stage
            app={product.name}
            tagline={product.tagline}
            shots={detail.shots}
            look={lookOf(detail)}
            move={move}
            index={index}
            onIndex={(i) => setShot({ slug, index: i })}
          />
        </div>

        <section aria-label={`${product.name} in detail`} className="order-4 mt-10 lg:mt-5">
          <div className="flex items-center justify-between gap-8 lg:flex-wrap lg:gap-y-4 xl:flex-nowrap">
            <div
              role="group"
              aria-label="Details"
              className="relative isolate flex w-full shrink-0 gap-1 rounded-full bg-secondary p-1 sm:w-fit"
            >
              {views.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={v.id === view}
                  onClick={() => setView(v.id)}
                  className={cn(
                    "relative z-[1] h-11 flex-1 whitespace-nowrap rounded-full px-1 text-[0.88rem] font-medium transition-[color,transform] duration-300 active:scale-[0.97] max-[350px]:text-[0.8rem] sm:px-5 sm:text-[0.94rem]",
                    v.id === view
                      ? "text-background"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {v.label}
                </button>
              ))}
              <Glide on={view} className="rounded-full bg-foreground" />
            </div>
            <Swap
              id={`${slug} ${index}`}
              move={STILL}
              className="hidden lg:order-first lg:grid lg:w-full xl:order-none xl:max-w-[27rem]"
              paneClassName="text-balance text-[0.94rem] leading-snug text-muted-foreground xl:text-right"
            >
              {detail.shots[index].detail}
            </Swap>
          </div>
          <Swap id={`${slug} ${view}`} move={move} turns className="mt-6">
            <Notes item={item} view={view} move={move} />
          </Swap>
          <Swap id={slug} move={STILL} className="mt-6">
            <p className="text-sm text-muted-foreground">{detail.shotNote}</p>
          </Swap>
        </section>
      </div>

      <Footer className="order-5 mt-12 lg:hidden" />
    </main>
  );
}

/** The words under the screens: problems with their answers, how it works, or the facts. */
function Notes({ item, view, move }: { item: Item; view: View; move: Move }) {
  const { product, detail } = item;
  const notes: { head?: string; body: string }[] =
    view === "solves"
      ? detail.useCases.map((u) => ({ head: u.problem, body: u.answer }))
      : view === "works"
        ? detail.highlights.map((body) => ({ body }))
        : [
            ...detail.facts.map((f) => ({ head: f.label, body: f.value })),
            { head: "Built with", body: product.tags.join(", ") },
          ];
  return (
    <ul
      className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:min-h-[9.5rem] lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
      style={{ "--n": notes.length } as CSSProperties}
    >
      {notes.map((n, i) => (
        <motion.li key={n.body} custom={{ ...move, i }} variants={inTurn}>
          {n.head && (
            <h3 className="mb-1.5 text-balance font-display text-[1.06rem] font-medium leading-snug tracking-tight">
              {n.head}
            </h3>
          )}
          <p className="text-pretty leading-normal text-muted-foreground">{n.body}</p>
        </motion.li>
      ))}
    </ul>
  );
}

function Action({ link, app, main }: { link: ProductLink; app: string; main: boolean }) {
  const external = link.href.startsWith("http");
  const props = {
    "data-testid": `product-${app}-${link.label}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    className: cn(
      "inline-flex h-12 items-center gap-1.5 rounded-full px-5 font-medium transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground",
      main ? "bg-[var(--name)] text-background" : "border border-border text-foreground",
    ),
    children: (
      <>
        {link.label}
        <ArrowUpRight className="h-4 w-4" />
      </>
    ),
  };
  if (link.internal) return <Link to={link.href} {...props} />;
  return (
    <a
      href={link.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      {...props}
    />
  );
}
