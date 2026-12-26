import { Download } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { profile } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const linkClass =
  "rounded-full bg-secondary px-3.5 py-2 text-secondary-foreground/80 transition-colors hover:bg-foreground hover:text-background";

export function Nav() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const onApps = pathname.replace(/\/$/, "") === "/apps";

  // The product page is standalone: no name, no links back — just the theme toggle.
  if (!onHome && !onApps) {
    return (
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="container flex items-center justify-end py-6">
          <ThemeToggle />
        </div>
      </header>
    );
  }

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex items-center justify-between gap-4 px-4 py-5 sm:px-6",
          onApps ? "max-w-[90rem] lg:px-12" : "max-w-5xl",
        )}
      >
        <Link
          to="/"
          onClick={() => onHome && window.scrollTo(0, 0)}
          className="font-display text-[0.95rem] font-semibold tracking-tight text-foreground"
        >
          rrv<span className="text-muted-foreground">.</span>
        </Link>
        <nav className="flex items-center gap-1.5 text-[0.8rem] font-medium">
          <Link
            to="/apps"
            data-testid="nav-apps"
            aria-current={onApps ? "page" : undefined}
            className={cn(linkClass, onApps && "text-foreground")}
          >
            Apps
          </Link>
          {onHome ? (
            <a href="#experience" className={cn(linkClass, "hidden sm:inline-block")}>
              Experience
            </a>
          ) : (
            <Link to="/#experience" className={cn(linkClass, "hidden sm:inline-block")}>
              Experience
            </Link>
          )}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={cn(linkClass, "hidden sm:inline-block")}
          >
            GitHub
          </a>
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            data-testid="nav-resume-download"
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-2 text-background transition-opacity hover:opacity-85"
          >
            <Download className="h-3.5 w-3.5" />
            Résumé
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
