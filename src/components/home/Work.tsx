import type { ReactNode } from "react";
import { Plus } from "lucide-react";
import { Fold } from "@/components/site/Fold";
import { heading, wide } from "@/components/site/Shell";
import {
  awards,
  dayJob,
  earlier,
  education,
  experience,
  highlights,
  languages,
  skills,
} from "@/data/resume";
import { cn } from "@/lib/utils";

const span = (period: string) => period.replace(" — ", " to ").replace("Present", "now");

type Row = { company: string; title: string; period: string; notes: string[] };
const rows: Row[] = [
  ...experience.map((r) => ({ ...r, notes: r.bullets })),
  ...earlier.map((r) => ({ ...r, notes: [r.note] })),
  { company: education.school, title: education.degree, period: education.period, notes: [] },
];

/** The day job, below the apps: numbers, every role, the stack, and what else there is to know. */
export function Work() {
  return (
    <div className={cn(wide, "space-y-24 pt-10 sm:pt-14")}>
      <section>
        <h2 data-rise className={cn(heading, "max-w-[34rem]")}>{dayJob}</h2>
        <dl data-testid="rafay-highlights" className="mt-9 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} data-rise className="flex flex-col-reverse justify-end">
              <dt className="mt-1.5 max-w-[13rem] text-[0.9rem] leading-snug text-muted-foreground">
                {h.label}
              </dt>
              <dd data-count className="text-[2.1rem] font-medium tabular-nums leading-none tracking-[-0.035em]">{h.stat}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="experience" className="scroll-mt-8">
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

      <section>
        <h2 data-rise className={heading}>What I work with</h2>
        <div className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <Fact key={s.group} head={s.group}>
              <p>{s.items.join(", ")}</p>
            </Fact>
          ))}
        </div>
      </section>

      <section>
        <h2 data-rise className={heading}>Recognition and languages</h2>
        <div className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-[2fr_1fr]">
          <Fact head="Recognition">
            {awards.map((a) => (
              <p key={a}>{a}</p>
            ))}
          </Fact>
          <Fact head="Languages">
            {languages.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </Fact>
        </div>
      </section>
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

function Fact({ head, children }: { head: string; children: ReactNode }) {
  return (
    <div data-rise>
      <h3 className="text-[0.97rem] font-medium">{head}</h3>
      <div className="mt-1.5 space-y-1 text-[0.9rem] leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}
