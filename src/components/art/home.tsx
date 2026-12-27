import type { ReactNode } from "react";
import { c, Card, Dot, Part, Person, Sign, Star, Window } from "./kit";

const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** The drawings of the home page. */
export const home: Record<string, ReactNode> = {
  // The last column is 2.82 times the first: growth of 182%.
  growth: (
    <>
      {[50, 66, 88, 112, 141].map((h, i) => (
        <Part key={h} i={i}>
          <rect x={88 + i * 46} y={220 - h} width="34" height={h} rx="9" fill={[c.d3, c.d3, c.d2, c.d2, c.d1][i]} />
        </Part>
      ))}
      <Part i={5} lift>
        <path d="M92 134C150 126 200 104 246 52M248 78l2-31-30 6" {...line} stroke={c.sun} strokeWidth="9" />
      </Part>
    </>
  ),
  tests: (
    <>
      <Part>
        <Window x={84} y={36} w={232} h={188} r={16} />
      </Part>
      {Array.from({ length: 15 }, (_, k) => (
        <Part key={k} i={k * 0.5 + 1} lift={k === 7}>
          <Sign x={118 + (k % 5) * 41} y={90 + Math.floor(k / 5) * 47} r={15} fill={k === 7 ? c.leaf : [c.d1, c.d2][(k + Math.floor(k / 5)) % 2]} kind="check" ink={k === 7 ? "#fff" : c.on} />
        </Part>
      ))}
    </>
  ),
  coverage: (
    <>
      <circle cx="200" cy="139" r="92" fill={c.cast} />
      <circle cx="200" cy="132" r="92" fill={c.paper} />
      <circle cx="200" cy="132" r="66" fill="none" stroke={c.d3} strokeWidth="22" />
      <circle cx="200" cy="132" r="66" fill="none" stroke={c.d1} strokeWidth="22" pathLength="100" className="sweep" transform="rotate(-90 200 132)" />
      <Part i={4} lift>
        <Sign x={200} y={132} r={27} fill={c.leaf} kind="check" />
      </Part>
      <Star x={318} y={64} />
      <Dot x={86} y={196} r={6} />
    </>
  ),
  team: (
    <>
      {[
        [140, 104, c.d2],
        [200, 92, c.d1],
        [260, 104, c.d2],
        [104, 176, c.d1],
        [168, 184, c.sun],
        [232, 184, c.d1],
        [296, 176, c.d2],
      ].map(([x, y, fill], i) => (
        <Part key={i} i={i} lift={i === 4}>
          <circle cx={x} cy={y as number} r="35" fill={c.paper} />
          <Person x={x as number} y={(y as number) + 4} s={1.02} fill={fill as string} />
        </Part>
      ))}
    </>
  ),
  medal: (
    <>
      <path d="M150 24h44l22 78-36 14ZM250 24h-44l-22 78 36 14Z" fill={c.d1} />
      <path d="M150 24h22l26 84-18 8Z" fill={c.d2} />
      <path d="M250 24h-22l-26 84 18 8Z" fill={c.d2} />
      <Part i={1} lift>
        <circle cx="200" cy="169" r="62" fill={c.cast} />
        <circle cx="200" cy="162" r="62" fill={c.sun} />
        <circle cx="200" cy="162" r="46" fill="none" stroke="#fff" strokeWidth="4" opacity=".6" />
        <path d="m200 130 9.800 19.800 21.800 3.200-15.800 15.400 3.700 21.700L200 179.900l-19.500 10.200 3.700-21.700L168.400 153l21.800-3.200Z" fill="#fff" />
      </Part>
      <Star x={302} y={94} fill={c.d2} />
      <Dot x={104} y={128} r={7} />
      <Dot x={300} y={206} r={5} fill={c.d1} />
    </>
  ),
  // The first letter in each: English, Hindi, Malayalam, French.
  languages: (
    <>
      {[
        [70, 40, c.d1, "A", c.on, 1],
        [208, 58, c.paper, "अ", c.d1, -1],
        [88, 136, c.paper, "അ", c.d1, 1],
        [222, 152, c.d2, "É", c.deep, -1],
      ].map(([x, y, fill, letter, ink, side], i) => {
        const [bx, by] = [x as number, y as number];
        const tail = side === 1 ? `M${bx + 20} ${by + 66}v22l26-24Z` : `M${bx + 88} ${by + 66}v22l-26-24Z`;
        return (
          <Part key={i} i={i} lift={i === 1}>
            <g fill={c.cast} transform="translate(0 6)">
              <rect x={bx} y={by} width="108" height="72" rx="24" />
              <path d={tail} />
            </g>
            <g fill={fill as string}>
              <rect x={bx} y={by} width="108" height="72" rx="24" />
              <path d={tail} />
            </g>
            <text x={bx + 54} y={by + 50} textAnchor="middle" fontSize="38" fontWeight="600" fill={ink as string}>
              {letter}
            </text>
          </Part>
        );
      })}
    </>
  ),
  letter: (
    <>
      <Part>
        <Card x={92} y={84} w={188} h={132} r={18} />
        <path d="m100 96 72 58a22 22 0 0 0 28 0l72-58" {...line} stroke={c.d2} strokeWidth="8" />
      </Part>
      <path d="M252 122C276 126 292 116 300 98" {...line} stroke={c.d1} strokeWidth="4" strokeDasharray=".1 10" />
      <Part i={2} lift>
        <path d="M250 58 340 30 306 112 290 78Z" fill={c.d1} />
        <path d="M340 30 290 78 294 100 306 112Z" fill={c.d2} />
      </Part>
      <Dot x={112} y={50} r={7} />
      <Star x={330} y={176} s={0.9} />
    </>
  ),
};
