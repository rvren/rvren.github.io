import { apps, type App } from "./catalogue";
import { logos } from "./logos";
import { skills } from "./resume";

export type Tool = { name: string; group: string; file?: string; flip?: boolean; apps: App[] };

/** How the apps' tags (projects.ts) say what the résumé says in full. */
const short: Record<string, string> = { "Claude API": "Claude", PostgreSQL: "Postgres", "Tailwind CSS": "Tailwind" };

const usedIn = (name: string) => apps.filter((a) => a.product.tags.includes(short[name] ?? name));

export const groups = skills.map(({ group, items }) => ({
  name: group,
  tools: items.map((name): Tool => ({ name, group, apps: usedIn(name), ...logos[name] })),
}));

/** Every tool that has a logo, each logo once. */
export const drawn = groups
  .flatMap((g) => g.tools)
  .filter((t, i, all) => t.file && all.findIndex((o) => o.file === t.file) === i);
