import type { CSSProperties, ReactNode } from "react";

/**
 * The parts the flat drawings are made of. A drawing is 400 by 264 and takes its
 * colours from the tile it is in (`.art` in site.css): d1 to d3 are the app's own
 * colour from deep to pale, and sun, leaf and coral are for the one thing to notice.
 */
export const c = {
  d1: "var(--d1)",
  d2: "var(--d2)",
  d3: "var(--d3)",
  paper: "var(--paper)",
  mute: "var(--mute)",
  cast: "var(--cast)",
  on: "var(--on)",
  deep: "var(--deep)",
  line: "var(--line)",
  sun: "var(--sun)",
  leaf: "var(--leaf)",
  coral: "var(--coral)",
};

/** A part that pops in on its turn. With `lift`, it also moves when the tile is pointed at. */
export const Part = ({ i = 0, lift, children }: { i?: number; lift?: boolean; children: ReactNode }) => (
  <g className="part" style={{ "--i": i } as CSSProperties}>
    {lift ? <g className="lift">{children}</g> : children}
  </g>
);

type Box = { x: number; y: number; w: number; h: number; r?: number };

export const Card = ({ x, y, w, h, r = 12, fill = c.paper, children }: Box & { fill?: string; children?: ReactNode }) => (
  <>
    <rect x={x} y={y + 7} width={w} height={h} rx={r} fill={c.cast} />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
    {children}
  </>
);

export const Window = ({ fill, bar = c.mute, ...box }: Box & { fill?: string; bar?: string; children?: ReactNode }) => (
  <Card {...box} fill={fill}>
    {[0, 1, 2].map((k) => (
      <circle key={k} cx={box.x + 15 + k * 11} cy={box.y + 14} r="3.4" fill={bar} />
    ))}
    {box.children}
  </Card>
);

/** Lines of text, by their widths. */
export const Lines = ({ x, y, w, gap = 15, h = 6.5, fill = c.mute }: { x: number; y: number; w: number[]; gap?: number; h?: number; fill?: string | string[] }) => (
  <>
    {w.map((width, i) => (
      <rect key={i} x={x} y={y + i * gap} width={width} height={h} rx={h / 2} fill={Array.isArray(fill) ? fill[i] : fill} />
    ))}
  </>
);

const signs: Record<string, ReactNode> = {
  check: <path d="M-5.2.4-1.6 4 5.4-3.8" />,
  cross: <path d="M-4-4 4 4M4-4-4 4" />,
  bang: <path d="M0-5.6V.8M0 5.2v.1" />,
  ask: <path d="M-3.2-2.8C-3-6.6 3.4-6.6 3.2-2.6 3.1-.4 0-.4 0 1.8M0 5.6v.1" />,
  play: <path d="M-2.6-4.4v8.8L4.6 0Z" fill="currentColor" />,
};
export const Sign = ({ x, y, r = 16, fill, kind, ink = "#fff" }: { x: number; y: number; r?: number; fill: string; kind: keyof typeof signs; ink?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={fill} />
    <g transform={`scale(${r / 11})`} fill="none" stroke="currentColor" color={ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {signs[kind]}
    </g>
  </g>
);

export const Person = ({ x, y, s = 1, fill = c.d1 }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <circle cy="-13" r="11" />
    <path d="M-20 20a20 18 0 0 1 40 0Z" strokeLinejoin="round" />
  </g>
);

/** A dotted way from one thing to the next. */
export const Way = ({ d, color = c.d1 }: { d: string; color?: string }) => (
  <path d={d} fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 10" />
);

/** Two lines of work that meet again. */
export const Branch = ({ x, y, s = 1, color = c.d1, end = c.leaf }: { x: number; y: number; s?: number; color?: string; end?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round">
    <path d="M-15-16V18M15-14C15 6-15 0-15 14" />
    <circle cx="-15" cy="-20" r="8" fill={color} stroke="none" />
    <circle cx="15" cy="-20" r="8" fill={color} stroke="none" />
    <circle cx="-15" cy="22" r="9" fill={end} stroke="none" />
  </g>
);

export const Star = ({ x, y, s = 1, fill = c.sun }: { x: number; y: number; s?: number; fill?: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-12C1.6-3.6 3.6-1.6 12 0 3.6 1.6 1.6 3.6 0 12-1.6 3.6-3.6 1.6-12 0-3.6-1.6-1.6-3.6 0-12Z" fill={fill} />
);

export const Dot = ({ x, y, r = 5, fill = c.d2 }: { x: number; y: number; r?: number; fill?: string }) => (
  <circle cx={x} cy={y} r={r} fill={fill} />
);

export const Drawing = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 400 264" aria-hidden className="drawing">
    {children}
  </svg>
);
