import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Plugin } from "vite";
import { appOrder } from "../src/data/apps";
import { products, slugOf } from "../src/data/projects";
import { profile } from "../src/data/resume";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * GitHub Pages knows nothing of the routes in App.tsx, so each page gets a copy of
 * index.html at its own address. That serves it with a 200, and gives a shared link
 * the app's own title and description. 404.html catches everything else.
 */
export function pages(): Plugin {
  let out = "dist";
  return {
    name: "pages",
    apply: "build",
    configResolved: (config) => {
      out = config.build.outDir;
    },
    closeBundle() {
      const home = readFileSync(join(out, "index.html"), "utf8");
      const page = (title: string, description: string) => {
        const [t, d] = [escape(title), escape(description)];
        const swaps: [RegExp, string][] = [
          [/<title>[^<]*<\/title>/, `<title>${t}</title>`],
          [/(property="og:title"\s+content=")[^"]*/, `$1${t}`],
          [/(name="description"\s+content=")[^"]*/, `$1${d}`],
          [/(property="og:description"\s+content=")[^"]*/, `$1${d}`],
        ];
        return swaps.reduce((html, [find, put]) => {
          if (!find.test(html)) throw new Error(`index.html has nothing for ${find}`);
          return html.replace(find, put);
        }, home);
      };
      // /apps/x is served from x.html, and /apps/x/ from x/index.html.
      const write = (path: string, html: string) => {
        mkdirSync(join(out, path), { recursive: true });
        writeFileSync(join(out, `${path}.html`), html);
        writeFileSync(join(out, path, "index.html"), html);
      };

      writeFileSync(join(out, "404.html"), home);
      const names = new Set([...appOrder, ...products.map((p) => p.name)]);
      write("apps", page(`Apps · ${profile.name}`, [...names].join(", ")));
      for (const p of products) {
        write(`apps/${slugOf(p.name)}`, page(`${p.name} · ${profile.name}`, `${p.tagline} ${p.description}`));
      }
    },
  };
}
