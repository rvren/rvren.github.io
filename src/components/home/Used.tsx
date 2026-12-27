import type { ReactNode } from "react";
import { hueOf, Mark } from "@/components/site/AppIcon";
import { AppLink } from "@/components/site/AppLink";
import type { Tool } from "@/data/tools";
import { cn } from "@/lib/utils";

/** The tool that is pointed at, and the apps on this site that are built with it. Its room is kept, so nothing below moves. */
export function Used({ tool, hint, className }: { tool: Tool | null; hint: ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-h-[5rem] flex-wrap content-start items-center gap-x-0.5 gap-y-1.5 text-[0.95rem] min-[360px]:gap-x-2 sm:min-h-[5.9rem]", className)}>
      {tool ? (
        <>
          <span className="mr-1 max-sm:basis-full max-sm:text-center">
            <span className="font-medium">{tool.name}</span>
            {tool.apps.length > 0 && <span className="text-muted-foreground"> in</span>}
          </span>
          {tool.apps.length === 0 && <span className="text-muted-foreground max-sm:basis-full max-sm:text-center">{tool.group}</span>}
          {tool.apps.map((app) => (
            <AppLink
              key={app.slug}
              to={`/apps/${app.slug}`}
              app={app.slug}
              aria-label={app.product.name}
              className="press inline-flex h-11 items-center rounded-full bg-card px-1.5 sm:pr-4 text-[0.875rem] duration-300 animate-in fade-in hover:bg-secondary"
            >
              <span data-app={app.slug} className="h-8 w-8" style={hueOf(app)}>
                <Mark app={app} />
              </span>
              <span className="max-sm:hidden">{app.product.name}</span>
            </AppLink>
          ))}
        </>
      ) : (
        <span className="text-muted-foreground">{hint}</span>
      )}
    </div>
  );
}
