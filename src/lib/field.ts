/**
 * The sums behind the glass that holds every app (components/site/Field.tsx).
 *
 * The apps lie in rings on a flat field, and the glass bends the field: full size in
 * the middle, smaller towards the rim, never quite reaching it. So any number of them
 * fits in the same circle. All lengths here are in radii of the glass.
 */
export type Spot = { x: number; y: number };

/** How many rings `n` apps need, with one in the middle. A ring takes six for each step out, and one more. */
const ringsFor = (n: number) => {
  let k = 0;
  while (1 + 3 * k * (k + 1) + k < n) k++;
  return k;
};

// By number of rings: more apps stand closer, are drawn smaller, and the glass bends more.
const pick = <T,>(list: T[], k: number) => list[Math.min(k, list.length) - 1] ?? list[0];

export function fieldOf(n: number) {
  const rings = ringsFor(n);
  const gap = pick([0.64, 0.5, 0.48, 0.45], rings);
  const spots: Spot[] = [{ x: 0, y: 0 }];
  // Shared out over the rings by their length, so the last one is not left half empty.
  const steps = (rings * (rings + 1)) / 2;
  let left = n - 1;
  for (let k = 1; k <= rings; k++) {
    const here = k === rings ? left : Math.min(left, Math.round(((n - 1) * k) / steps));
    for (let j = 0; j < here; j++) {
      const turn = (j + (k % 2 ? 0 : 0.5)) / here - 0.25;
      spots.push({
        x: Math.cos(turn * 2 * Math.PI) * k * gap,
        y: Math.sin(turn * 2 * Math.PI) * k * gap,
      });
    }
    left -= here;
  }
  return {
    spots: spots.slice(0, n),
    /** How far out the last ring is on the flat field. */
    reach: rings * gap,
    /** The size of a mark in the middle. */
    size: pick([0.46, 0.41, 0.38, 0.35], rings),
    /** How far from the middle the bending starts to tell. */
    bend: pick([2.2, 1.3, 1.04, 0.98], rings),
  };
}

export type FieldShape = ReturnType<typeof fieldOf>;

// Around the pointer: how far its pull goes, how large it makes what is right under it,
// and how much room it clears. Keep the last one well under 1. It moves an app away from a
// pointer on its way there, and past 1 the app would run off faster than it is approached.
const PULL = { within: 0.32, size: 0.72, room: 0.35 };

/** Where a spot is seen, and how large (1 is full size), with the view centred on `at`. */
export function seen(spot: Spot, at: Spot, shape: FieldShape, pointer: Spot & { on: number }) {
  const [dx, dy] = [spot.x - at.x, spot.y - at.y];
  const d = Math.hypot(dx, dy);
  const out = shape.bend * Math.tanh(d / shape.bend);
  const flat = 1 - (out / shape.bend) ** 2;
  const [x, y] = d ? [(dx * out) / d, (dy * out) / d] : [0, 0];

  const [px, py] = [x - pointer.x, y - pointer.y];
  const near = Math.hypot(px, py) / PULL.within;
  if (near >= 1) return { x, y, scale: flat, swollen: 0 };
  // An app that is already large needs no help, and stays where it is.
  const need = Math.max(0, PULL.size - flat) * pointer.on * (1 - near) ** 1.4;
  const spread = 1 + (need / PULL.size) * PULL.room;
  return {
    x: pointer.x + px * spread,
    y: pointer.y + py * spread,
    scale: flat + need,
    /** How much of its size it owes to the pointer. */
    swollen: need,
  };
}
