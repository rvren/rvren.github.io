import type { ReactNode } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { home } from "@/components/art/home";
import { Ring } from "@/components/home/Ring";
import { Fold } from "@/components/site/Fold";
import { Email } from "@/components/site/Email";
import { Sections } from "@/components/site/Sections";
import { heading, wide } from "@/components/site/Shell";
import { Tile } from "@/components/site/Tile";
import {
  awards,
  contact,
  dayJob,
  earlier,
  education,
  experience,
  highlights,
  languages,
} from "@/data/resume";
import { cn } from "@/lib/utils";

const span = (period: string) => period.replace(" — ", " to ").replace("Present", "now");

const parts = [
  { id: "work", label: "Day job" },
  { id: "experience", label: "Experience" },
  { id: "tools", label: "Tools" },
  { id: "more", label: "More" },
];

const link = "linked flex h-11 items-center gap-1.5 font-medium";

type Row = { company: string; title: string; period: string; notes: string[] };
const rows: Row[] = [
  ...experience.map((r) => ({ ...r, notes: r.bullets })),
  ...earlier.map((r) => ({ ...r, notes: [r.note] })),
  { company: education.school, title: education.degree, period: education.period, notes: [] },
];

/** The day job, below the apps: numbers, every role, the stack, and what else there is to know. */
export function Work() {
  return (
    <div className={cn(wide, "pt-10 sm:pt-14")}>
      <Sections items={parts} />
      <div className="space-y-24 pt-14">
        <section id="work" className="scroll-mt-24">
          <h2 data-rise className={cn(heading, "max-w-[34rem]")}>{dayJob}</h2>
          <dl data-testid="rafay-highlights" className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.label} data-rise className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 max-w-[13rem] text-balance text-[0.9rem] leading-snug text-muted-foreground">
                  {h.label}
                </dt>
                <dd data-count className="mt-5 text-[2.1rem] font-medium tabular-nums leading-none tracking-[-0.035em]">{h.stat}</dd>
                <dd aria-hidden>
                  <Tile art={home[h.art]} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="experience" className="scroll-mt-24">
          <h2 data-rise className={heading}>Experience</h2>
          <ul className="mt-6 border-b border-border text-[0.97rem]">
            {rows.map((r) => (
              <li key={`${r.company} ${r.period}`} data-rise className="border-t border-border">
                {r.notes.length ? (
                  <Fold
                    className="role"
                    head={
                      <Line row={r}>
                        <Plus aria-hidden strokeWidth={1.5} className="h-[1.1rem] w-[1.1rem]" />
                      </Line>
                    }
                  >
                    <ul className="max-w-[44rem] space-y-2.5 pb-7 pt-1 leading-relaxed text-muted-foreground md:ml-[calc(30%+1.5rem)]">
                      {r.notes.map((n) => (
                        <li key={n} className="text-pretty">
                          {n}
                        </li>
                      ))}
                    </ul>
                  </Fold>
                ) : (
                  <Line row={r} />
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="tools" className="scroll-mt-24">
          <h2 data-rise className={heading}>What I work with</h2>
          <Ring />
        </section>

        <section id="more" className="scroll-mt-24">
          <h2 data-rise className={heading}>More about me</h2>
          <div className="mt-7 grid gap-x-8 gap-y-12 md:grid-cols-3">
            <div data-rise>
              <Tile art={home.medal} title="Recognition">
                <ul className="mt-3 space-y-1.5 text-[0.95rem] leading-snug text-muted-foreground">
                  {awards.map((a) => (
                    <li key={a} className="text-pretty">{a}</li>
                  ))}
                </ul>
              </Tile>
            </div>
            <div data-rise>
              <Tile art={home.languages} title="Languages">
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{languages.join(", ")}</p>
              </Tile>
            </div>
            <div data-rise>
              <Tile art={home.letter} title="Get in touch">
                <div className="mt-1.5 flex flex-col items-start">
                  {contact.map((c) => {
                    const label = (
                      <>
                        {c.label}
                        <ArrowUpRight data-go="out" className="h-4 w-4" strokeWidth={2} />
                      </>
                    );
                    return c.href.startsWith("mailto:") ? (
                      <Email key={c.label} href={c.href} place="bottom-full left-0 origin-bottom-left" className={link}>
                        {label}
                      </Email>
                    ) : (
                      <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className={link}>
                        {label}
                      </a>
                    );
                  })}
                </div>
              </Tile>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Line({ row, children }: { row: Row; children?: ReactNode }) {
  return (
    <div className="grid grid-cols-[1fr_1.1rem] items-center gap-x-6 py-[0.95rem] md:grid-cols-[30%_1fr_auto_1.1rem]">
      <span className="font-medium">{row.company}</span>
      <span className="col-start-1 md:col-start-auto">{row.title}</span>
      <span className="col-start-1 text-[0.9rem] tabular-nums text-muted-foreground md:col-start-auto">
        {span(row.period)}
      </span>
      <span className="col-start-2 row-start-1 md:col-start-auto md:row-start-auto">{children}</span>
    </div>
  );
}
