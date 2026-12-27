import activity from "@/data/activity.json";

type Entry = { weekly: number[]; lastCommit: string | null };

const DAY = 86_400_000;
// A product counts as "building now" when it had a commit in the 3 weeks before
// the snapshot. A snapshot older than 30 days claims nothing, so a stale deploy
// can never say work is happening when nobody has checked.
const ACTIVE_WITHIN = 21 * DAY;
const SNAPSHOT_MAX_AGE = 30 * DAY;

const generatedAt = Date.parse(activity.generatedAt);
const products = activity.products as Record<string, Entry>;

/** The commits behind "Building now", or null for a product that has not earned it. */
export function activityFor(name: string) {
  const entry = products[name];
  if (!entry?.lastCommit) return null;
  const last = Date.parse(entry.lastCommit);
  const fresh = Date.now() - generatedAt < SNAPSHOT_MAX_AGE;
  const active = fresh && generatedAt - last < ACTIVE_WITHIN;
  // GitHub's weekly stats lag on a new repo; never print "0 commits" beside "Building now".
  const lastFourWeeks = entry.weekly.slice(-4).reduce((a, b) => a + b, 0);
  if (!active || lastFourWeeks === 0) return null;
  return { lastFourWeeks };
}
