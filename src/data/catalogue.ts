import { appDetails, appOrder, type AppDetail } from "./apps";
import { products, slugOf, type Product } from "./projects";
import { standIns } from "./standIns";

/** One app as the pages use it: what it is, and its detail once it has some. */
export type App = {
  slug: string;
  product: Product;
  detail?: AppDetail;
};

const place = (name: string) => appOrder.indexOf(name) + 1 || Infinity;

const real = products
  .map((product): App => ({ slug: slugOf(product.name), product, detail: appDetails[product.name] }))
  .sort((a, b) => place(a.product.name) - place(b.product.name));

export const apps: App[] = [...real, ...standIns(real.length)];

export const findApp = (slug?: string) => apps.find((a) => a.slug === slug);

/**
 * The home page is always two rows of four. Up to eight apps fill it; past that,
 * the last place is a lens that holds all the rest.
 */
export const PLACES = 8;
export const front = apps.length > PLACES ? apps.slice(0, PLACES - 1) : apps;
export const rest = apps.slice(front.length);

const COUNT = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
export const countWord = COUNT[apps.length] ?? String(apps.length);
