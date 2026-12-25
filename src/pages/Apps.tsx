import { useEffect } from "react";
import { ArrowDown } from "lucide-react";
import { Dock } from "@/components/apps/Dock";
import { Gallery } from "@/components/apps/Gallery";
import { StatusPill } from "@/components/home/Activity";
import {
  brandStyle,
  Footer,
  Kicker,
  ProductActions,
  Tags,
} from "@/components/home/parts";
import { appDetails, type AppDetail } from "@/data/apps";
import { products, type Product } from "@/data/projects";
import { profile } from "@/data/resume";

type Item = { slug: string; product: Product; detail: AppDetail };

const items: Item[] = products.flatMap((product) => {
  const detail = appDetails[product.name];
  return detail ? [{ slug: detail.slug, product, detail }] : [];
});

export default function Apps() {
  useEffect(() => {
    const before = document.title;
    document.title = `Apps · ${profile.name}`;
    return () => {
      document.title = before;
    };
  }, []);

  return (
    <>
      <main className="mx-auto max-w-6xl px-4 pb-28 pt-32 sm:px-6 sm:pt-40">
        <header className="animate-fade-up">
          <h1 className="font-display text-[3.2rem] font-light leading-none tracking-[-0.045em] sm:text-[5.2rem]">
            Apps
          </h1>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-foreground/85">
            Everything I have designed and built on my own time: what each app is
            for, the problems it solves, and how it looks in use.
          </p>

          <ul className="mt-14 border-b border-border">
            {items.map(({ slug, product }) => (
              <li key={slug} className="border-t border-border">
                <a
                  href={`#${slug}`}
                  data-testid={`apps-index-${slug}`}
                  className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[2.5rem_9rem_1fr_auto] sm:gap-6"
                >
                  <img
                    src={product.icon}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-[11px]"
                  />
                  <span className="min-w-0 sm:contents">
                    <span className="block font-display text-[1.05rem] font-medium tracking-tight">
                      {product.name}
                    </span>
                    <span className="block text-sm text-muted-foreground transition-colors group-hover:text-foreground">
                      {product.tagline}
                    </span>
                  </span>
                  <span className="flex items-center gap-5">
                    <Kicker className="hidden md:block">{product.kicker}</Kicker>
                    <ArrowDown className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-y-0.5 group-hover:text-foreground" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </header>

        {items.map((item, i) => (
          <AppSection key={item.slug} item={item} eager={i === 0} />
        ))}

        <Footer className="mt-28" />
      </main>
      <Dock items={items} />
    </>
  );
}

function AppSection({ item, eager }: { item: Item; eager: boolean }) {
  const { slug, product, detail } = item;
  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-name`}
      style={brandStyle(product)}
      className="-scroll-mt-16 pt-28 sm:-scroll-mt-24 sm:pt-40"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-4 sm:items-center sm:gap-6">
          <img
            src={product.icon}
            alt=""
            width={80}
            height={80}
            className="h-14 w-14 rounded-[15px] sm:h-20 sm:w-20 sm:rounded-[21px]"
          />
          <div>
            <h2
              id={`${slug}-name`}
              className="font-display text-[2.3rem] font-light leading-none tracking-[-0.04em] sm:text-[3.2rem]"
            >
              {product.name}
            </h2>
            <p className="mt-2 text-foreground/85 sm:text-lg">{product.tagline}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <StatusPill product={product} />
          <ProductActions product={product} />
        </div>
      </div>

      <div className="mt-8 sm:mt-10">
        <Gallery app={product.name} shots={detail.shots} eager={eager} />
      </div>

      <div className="mt-12 grid gap-12 sm:mt-16 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <Heading>What it is</Heading>
          <p className="mt-4 leading-relaxed text-foreground/90">
            {product.description}
          </p>
          <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            {detail.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full"
                  style={{ background: "var(--brand)" }}
                />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Heading>What it solves</Heading>
          <dl className="mt-4">
            {detail.useCases.map((u) => (
              <div
                key={u.problem}
                className="grid gap-x-8 gap-y-2 border-t border-border py-5 first:border-t-0 first:pt-0 sm:grid-cols-2"
              >
                <dt className="font-display text-[1.02rem] font-medium leading-snug tracking-tight">
                  {u.problem}
                </dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">
                  {u.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-6 sm:mt-12 lg:grid-cols-4">
        {detail.facts.map((f) => (
          <div key={f.label}>
            <dt className="text-xs text-muted-foreground">{f.label}</dt>
            <dd className="mt-1 text-sm leading-snug">{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tags items={product.tags} />
        <p className="text-xs text-muted-foreground">{detail.shotNote}</p>
      </div>
    </section>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-sm text-muted-foreground">{children}</h3>;
}
