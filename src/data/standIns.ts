import type { App } from "./catalogue";

// Hues the real apps do not use, so that the two are easy to tell apart.
const HUES = [
  { glow: "#FFB38A", ink: "#A8481B" },
  { glow: "#FF9BB8", ink: "#B8265A" },
  { glow: "#9BD0FF", ink: "#1D6AA5" },
  { glow: "#E3C56B", ink: "#80620C" },
  { glow: "#E0A6F5", ink: "#8A35AC" },
  { glow: "#B9D67A", ink: "#56701A" },
];

/**
 * For looking at the site as it will be with more apps in it: `npm run dev`, then
 * open /?apps=24. They are named App 8, App 9 and so on, and exist only on the dev
 * server; the condition is false in a build, so none of this is in the site.
 */
export function standIns(have: number): App[] {
  if (!import.meta.env.DEV) return [];
  const want = Number(new URLSearchParams(window.location.search).get("apps"));
  return Array.from({ length: Math.min(Math.max(0, want - have), 200) }, (_, i) => {
    const n = have + i + 1;
    return {
      slug: `app-${n}`,
      product: {
        name: `App ${n}`,
        tagline: "A stand-in, to show the page with more apps.",
        description: "This app does not exist. It stands in for one that is still to come.",
        kicker: "stand-in",
        icon: "",
        hue: HUES[i % HUES.length],
        tags: [],
        links: [],
        year: "",
      },
    };
  });
}
