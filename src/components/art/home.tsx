import type { CSSProperties, ReactNode } from "react";
import { box, bubble, Clay, Dip, Etch, From, Glass, Person, polar, ring, Text } from "./kit";

const star = `M${Array.from({ length: 10 }, (_, k) => polar(200, 158, k % 2 ? 20 : 42, k * 36)).join("L")}Z`;

/** The drawings of the home page. */
export const home: Record<string, ReactNode> = {
  // The last column is 2.82 times the first: growth of 182%.
  growth: (
    <From x={66}>
      {[58, 76, 102, 130].map((h, i) => (
        <Clay key={h} i={i} d={box(66 + i * 56, 226 - h, 44, h, 17)} />
      ))}
      <Glass i={5} d={box(290, 62, 44, 164, 17)} />
    </From>
  ),
  tests: (
    <From x={92}>
      <Clay d={box(92, 28, 216, 208, 40)} />
      {Array.from({ length: 20 }, (_, k) => (
        <Dip key={k} d={ring(128 + (k % 5) * 36, 72 + Math.floor(k / 5) * 40, 10)} />
      ))}
      <Glass i={3} line={27} d="M142 130 186 174 278 76" />
    </From>
  ),
  coverage: (
    <From x={92}>
      <Clay d={ring(200, 132, 108)} />
      <Dip line={30} d={ring(200, 132, 77)} />
      <g className="piece po-glass" style={{ "--i": 2 } as CSSProperties}>
        <circle cx="200" cy="132" r="77" pathLength="100" transform="rotate(-90 200 132)" className="po-arc" />
      </g>
      <Clay i={3} d={ring(200, 132, 40)} />
    </From>
  ),
  team: (
    <From x={51}>
      {[[80, 72], [160, 72], [240, 72], [320, 72], [120, 184], [200, 184], [280, 184]].map(([x, y], i) => (
        <Person key={x} x={x} y={y} s={1.12} i={i} />
      ))}
    </From>
  ),
  medal: (
    <From x={114}>
      <Glass i={0} soft={6} d="M132 18H172L212 96 180 112Z" />
      <Glass i={1} soft={6} d="M268 18H228L188 96 220 112Z" />
      <Clay i={2} over d={ring(200, 158, 86)} />
      <Dip line={7} d={ring(200, 158, 67)} />
      <Glass i={4} soft={12} d={star} />
    </From>
  ),
  // The first letter in each: English, Hindi, Malayalam, French.
  languages: (
    <From x={58}>
      <Glass i={0} d={bubble(58, 22, 126, 86, 28, "left")}>
        <Text x={121} y={82} size={48} on="glass">A</Text>
      </Glass>
      <Clay i={1} d={bubble(216, 34, 126, 86, 28, "right")}>
        <Text x={279} y={93} size={46}>अ</Text>
      </Clay>
      <Clay i={2} d={bubble(58, 142, 126, 86, 28, "left")}>
        <Text x={121} y={200} size={44}>അ</Text>
      </Clay>
      <Glass i={3} d={bubble(216, 154, 126, 86, 28, "right")}>
        <Text x={279} y={214} size={48} on="glass">É</Text>
      </Glass>
    </From>
  ),
  letter: (
    <From x={62}>
      <Clay d={box(62, 88, 216, 150, 28)}>
        <Etch line={6} d="M82 220 134 176M258 220 206 176" />
      </Clay>
      <Clay i={1} d="M90 88H250C268 88 280 98 270 110L188 176Q170 190 152 176L70 110C60 98 72 88 90 88Z" />
      <Glass i={4} soft={10} d="M352 24 236 62 286 90Z" />
      <Glass i={5} soft={10} deep d="M352 24 286 90 312 142Z" />
    </From>
  ),
};
