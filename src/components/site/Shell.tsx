import { useRef, type ReactNode } from "react";
import { Download, Moon, Sun } from "lucide-react";
import { contact, profile } from "@/data/resume";
import { openFrom } from "@/lib/go";
import { useArrival } from "@/lib/motion";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { AppLink } from "./AppLink";
import { Email } from "./Email";

/** The width of every page, and its margins. */
export const wide = "mx-auto w-full max-w-[71rem] px-5 sm:px-8";

export const heading = "text-balance text-[1.6rem] font-medium leading-[1.2] tracking-[-0.025em]";
export const quiet = "text-muted-foreground transition-colors duration-300 hover:text-foreground";
export const outline =
  "press inline-flex h-11 items-center gap-2 rounded-full border border-foreground/20 px-[1.125rem] text-[0.9rem] font-medium hover:border-foreground";
export const round =
  "press grid h-11 w-11 shrink-0 place-items-center rounded-full border border-foreground/20 hover:border-foreground";

function ContactLinks({ className, place }: { className: string; place: string }) {
  return contact.map((c) => {
    const label = <span className="drawn">{c.label}</span>;
    return c.href.startsWith("mailto:") ? (
      <Email key={c.label} href={c.href} place={place} className={cn(quiet, className)}>
        {label}
      </Email>
    ) : (
      <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className={cn(quiet, className)}>
        {label}
      </a>
    );
  });
}

function ThemeSwitch() {
  const { theme, toggle } = useTheme();
  const Icon = theme === "dark" ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={(e) => openFrom(e.currentTarget, toggle)}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      data-testid="theme-switch"
      className={round}
    >
      <Icon key={theme} className="turned h-[1.1rem] w-[1.1rem]" strokeWidth={1.75} />
    </button>
  );
}

/** Every page of the portfolio: its look, the bar at the top and the line at the end. */
export function Shell({ home, children }: { home?: boolean; children: ReactNode }) {
  const site = useRef<HTMLDivElement>(null);
  useArrival(site);
  return (
    <div ref={site} className="site min-h-screen overflow-x-clip">
      <header className={cn(wide, "flex h-[4.75rem] items-center justify-between gap-4")}>
        {home ? (
          <p className="text-[0.9rem] text-muted-foreground">{profile.location}</p>
        ) : (
          <AppLink
            to="/"
            data-testid="nav-home"
            className="flex h-11 items-center whitespace-nowrap text-[0.9rem] font-medium"
          >
            <span className="sm:hidden">{profile.shortName}</span>
            <span className="hidden sm:inline">{profile.name}</span>
          </AppLink>
        )}
        <nav aria-label="Main" className="flex items-center gap-2">
          <div className="hidden text-[0.9rem] md:flex">
            {home && (
              <a href="#experience" className={cn(quiet, "flex h-11 items-center px-3")}>
                <span className="drawn">Experience</span>
              </a>
            )}
            <ContactLinks place="right-0 top-full origin-top-right" className="flex h-11 items-center px-3" />
          </div>
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            data-testid="nav-resume-download"
            className={cn(outline, "md:ml-2")}
          >
            Résumé
            <Download data-go="down" className="h-4 w-4" strokeWidth={1.75} />
          </a>
          <ThemeSwitch />
        </nav>
      </header>
      {children}
      <footer className={cn(wide, "mt-24 pb-6 text-[0.9rem] text-muted-foreground")}>
        <div className="flex flex-wrap items-center justify-between gap-x-8 border-t border-border pt-3">
          <span className="py-3">© 2026 {profile.name}</span>
          <span className="-mx-3 flex">
            <ContactLinks
              place="bottom-full left-3 origin-bottom-left sm:left-auto sm:right-0 sm:origin-bottom-right"
              className="flex h-11 items-center px-3"
            />
          </span>
        </div>
      </footer>
    </div>
  );
}
