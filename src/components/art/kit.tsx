import { useId, type CSSProperties, type ReactNode } from "react";

/**
 * The parts the drawings are made of: the same porcelain and coloured glass as the icons.
 * Clay stands up from the page and Glass has the app's own colour. A Dip is pressed into
 * the porcelain, an Etch is a line cut in it, and a Cut is a mark on glass. A drawing is
 * 400 by 264. `i` is a part's turn when the parts are set down, one after the other.
 */
const turn = (i: number) => ({ "--i": i }) as CSSProperties;

type Part = {
  d: string;
  i?: number;
  /** Draw the path itself, this thick, and not what is inside it. */
  line?: number;
  children?: ReactNode;
};

/** `over` is for a part that lies on glass: it throws a shadow there, and no light. */
export const Clay = ({ d, i = 0, line, over, children }: Part & { over?: boolean }) => (
  <g className="piece po-clay" data-over={over || undefined} style={turn(i)}>
    <path d={d} data-line={line ? "" : undefined} strokeWidth={line} />
    {children}
  </g>
);

/** `pale` is thin glass that lets the porcelain through, `deep` is in the shade; `soft` rounds sharp corners. */
export const Glass = ({ d, i = 0, line, soft, pale, deep, children }: Part & { soft?: number; pale?: boolean; deep?: boolean }) => (
  <g className="piece po-glass" data-pale={pale || undefined} data-deep={deep || undefined} style={turn(i)}>
    <path d={d} data-line={line ? "" : undefined} data-soft={soft ? "" : undefined} strokeWidth={line ?? soft} />
    {children}
  </g>
);

export const Dip = ({ d, line }: { d: string; line?: number }) => (
  <path d={d} className="po-dip" data-line={line ? "" : undefined} strokeWidth={line} />
);
export const Etch = ({ d, line = 7 }: { d: string; line?: number }) => <path d={d} className="po-etch" strokeWidth={line} />;
export const Cut = ({ d, line = 7 }: { d: string; line?: number }) => <path d={d} className="po-cut" strokeWidth={line} />;

export const Text = ({ x, y, size, on, children }: { x: number; y: number; size: number; on?: "glass"; children: ReactNode }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} className="po-text" data-on={on}>
    {children}
  </text>
);

/** Where a drawing starts, so that its left edge is over the start of the words below it. */
export const From = ({ x, children }: { x: number; children: ReactNode }) => <g transform={`translate(${-x} 0)`}>{children}</g>;

/* ---- paths ---- */

const n = (v: number) => +v.toFixed(1);
/** A point `r` from x, y; 0 is up and 90 is right. */
export const polar = (x: number, y: number, r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${n(x + Math.cos(a) * r)} ${n(y + Math.sin(a) * r)}`;
};
export const arc = (x: number, y: number, r: number, from: number, to: number) =>
  `M${polar(x, y, r, from)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${polar(x, y, r, to)}`;
export const ring = (x: number, y: number, r: number) => `M${x} ${n(y - r)}a${r} ${r} 0 1 1-.01 0Z`;
export const box = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1-${r} ${r}H${x + r}a${r} ${r} 0 0 1-${r}-${r}V${y + r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
export const poly = (...points: string[]) => `M${points.join("L")}Z`;
/** Lines of writing, by their widths. */
export const words = (x: number, y: number, widths: number[], gap = 18) => widths.map((w, k) => `M${x} ${y + k * gap}h${w}`).join("");
/** A speech bubble whose tail is under its left or its right end. */
export const bubble = (x: number, y: number, w: number, h: number, r: number, side: "left" | "right") => {
  const right = `H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1-${r} ${r}`;
  const foot = side === "left" ? `H${x + r + 24}l-18 17c-4 4-9 2-9-4v-13` : `v13c0 6-5 8-9 4l-18-17`;
  return `M${x + r} ${y}${right}${foot}H${x + r}a${r} ${r} 0 0 1-${r}-${r}V${y + r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
};

const signs = {
  check: (x: number, y: number, s: number) => `M${n(x - 8 * s)} ${n(y + 0.5 * s)}l${n(5.5 * s)} ${n(5.5 * s)} ${n(10.5 * s)}-${n(11.5 * s)}`,
  bang: (x: number, y: number, s: number) => `M${x} ${n(y - 9 * s)}v${n(9.5 * s)}M${x} ${n(y + 8.5 * s)}v.1`,
  ask: (x: number, y: number, s: number) =>
    `M${n(x - 5 * s)} ${n(y - 4 * s)}c0-${n(6 * s)} ${n(10 * s)}-${n(6 * s)} ${n(10 * s)} 0 0 ${n(4 * s)}-${n(5 * s)} ${n(3.5 * s)}-${n(5 * s)} ${n(7 * s)}M${x} ${n(y + 9 * s)}v.1`,
};
/** A round sign with its mark cut in it, of glass or of porcelain. */
export const Sign = ({ x, y, r, kind, i = 0, of: Of = Glass }: { x: number; y: number; r: number; kind: keyof typeof signs; i?: number; of?: typeof Glass | typeof Clay }) => (
  <Of d={ring(x, y, r)} i={i}>
    <path d={signs[kind](x, y, r / 17)} className={Of === Glass ? "po-cut" : "po-ink"} strokeWidth={n(r * 0.19)} />
  </Of>
);

/** Somebody: a porcelain body and a head of glass. */
export const Person = ({ x, y, s = 1, i = 0 }: { x: number; y: number; s?: number; i?: number }) => (
  <>
    <Clay
      i={i}
      d={`M${n(x - 26 * s)} ${n(y + 38 * s)}v-${n(6 * s)}a${n(26 * s)} ${n(26 * s)} 0 0 1 ${n(52 * s)} 0v${n(6 * s)}a${n(8 * s)} ${n(8 * s)} 0 0 1-${n(8 * s)} ${n(8 * s)}H${n(x - 18 * s)}a${n(8 * s)} ${n(8 * s)} 0 0 1-${n(8 * s)}-${n(8 * s)}Z`}
    />
    <Glass i={i + 1} d={ring(x, n(y - 15 * s), n(17 * s))} />
  </>
);

export function Drawing({ children }: { children: ReactNode }) {
  const id = `po${useId().replace(/:/g, "")}`;
  const paint = Object.fromEntries(["body", "colour", "dip", "edge"].map((k) => [`--${k}`, `url(#${id}${k})`]));
  return (
    <svg viewBox="0 0 400 264" aria-hidden className="drawing" style={paint as CSSProperties}>
      <linearGradient id={`${id}body`} x2=".7" y2="1">
        <stop stopColor="var(--hi)" />
        <stop offset="1" stopColor="var(--lo)" />
      </linearGradient>
      <linearGradient id={`${id}colour`} gradientUnits="userSpaceOnUse" x1="110" y1="10" x2="250" y2="250">
        <stop stopColor="var(--c1)" />
        <stop offset="1" stopColor="var(--c2)" />
      </linearGradient>
      <linearGradient id={`${id}dip`} x1=".1" x2=".6" y2="1">
        <stop stopColor="var(--deep)" />
        <stop offset="1" stopColor="var(--shallow)" />
      </linearGradient>
      <linearGradient id={`${id}edge`} x2=".5" y2="1">
        <stop stopColor="#fff" stopOpacity=".75" />
        <stop offset=".6" stopColor="#fff" stopOpacity=".08" />
      </linearGradient>
      {children}
    </svg>
  );
}
