import type { ReactNode } from "react";
import { Branch, c, Card, Dot, Lines, Part, Person, Sign, Star, Way, Window } from "./kit";

const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** One drawing for each problem an app solves, in the order of `useCases` in data/apps.ts. */
export const art: Record<string, ReactNode[]> = {
  Windtunnel: [
    // A short requirement, and the risk and the question found in it.
    <>
      <Part>
        <Card x={122} y={36} w={132} h={184}>
          <Lines x={142} y={60} w={[54]} h={9} fill={c.d1} />
          <Lines x={142} y={86} w={[92, 92, 70, 92, 82, 92, 48]} gap={17} fill={[c.mute, c.sun, c.mute, c.mute, c.coral, c.mute, c.mute]} />
        </Card>
      </Part>
      <Part i={2}>
        <path d="M242 106h24M232 157h50" {...line} stroke={c.d2} strokeWidth="3.5" />
      </Part>
      <Part i={3} lift>
        <Sign x={286} y={96} r={24} fill={c.sun} kind="ask" ink="#3a2a00" />
      </Part>
      <Part i={4}>
        <Sign x={300} y={166} r={21} fill={c.coral} kind="bang" />
      </Part>
      <Dot x={92} y={84} r={7} />
      <Dot x={82} y={176} r={4.5} fill={c.d1} />
    </>,
    // Three services that each pass, and what goes wrong between two of them.
    <>
      <path d="M122 92H278M122 92 200 192 278 92" {...line} stroke={c.d2} strokeWidth="6" />
      {[
        [122, 88],
        [278, 88],
        [200, 192],
      ].map(([x, y], i) => (
        <Part key={x} i={i}>
          <Card x={x - 38} y={y - 38} w={76} h={76} r={18}>
            <Lines x={x - 22} y={y - 20} w={[44, 28]} gap={13} />
            <Sign x={x + 14} y={y + 16} r={11} fill={c.leaf} kind="check" />
          </Card>
        </Part>
      ))}
      <Part i={4} lift>
        <circle cx="200" cy="92" r="30" fill={c.coral} opacity=".2" />
        <Sign x={200} y={92} r={20} fill={c.coral} kind="bang" />
      </Part>
    </>,
    // One cable pulled out, and the customer at the end of the line.
    <>
      <path d="M108 132h46M246 132h54" {...line} stroke={c.d1} strokeWidth="8" />
      <Part>
        <Card x={52} y={84} w={74} h={96} r={14}>
          {[102, 126, 150].map((y) => (
            <g key={y}>
              <rect x="66" y={y} width="46" height="12" rx="6" fill={c.d3} />
              <circle cx="104" cy={y + 6} r="3.4" fill={c.d1} />
            </g>
          ))}
        </Card>
      </Part>
      <Part i={1}>
        <path d="M150 114h16a18 18 0 0 1 0 36h-16a4 4 0 0 1-4-4v-28a4 4 0 0 1 4-4Z" fill={c.d1} />
        <path d="M184 124h12M184 140h12" {...line} stroke={c.d1} strokeWidth="5" />
      </Part>
      <Part i={2} lift>
        <path d="M250 112h-16a20 20 0 0 0 0 40h16a4 4 0 0 0 4-4v-32a4 4 0 0 0-4-4Z" fill={c.d2} />
      </Part>
      <Part i={3}>
        <path d="m204 104-8-16M212 100l4-18M204 160l-8 16M212 164l4 18" {...line} stroke={c.coral} strokeWidth="5" />
      </Part>
      <Part i={4}>
        <circle cx="318" cy="139" r="40" fill={c.cast} />
        <circle cx="318" cy="132" r="40" fill={c.paper} />
        <Person x={318} y={136} s={1.1} />
        <Sign x={346} y={102} r={13} fill={c.coral} kind="bang" />
      </Part>
    </>,
  ],
  plinth: [
    // Heat over the part everybody uses, and the better place for it.
    <>
      <Part>
        <Window x={88} y={36} w={224} h={186} r={14}>
          <rect x="104" y="66" width="192" height="42" rx="8" fill={c.d3} />
          <rect x="104" y="118" width="90" height="42" rx="8" fill={c.mute} />
          <rect x="206" y="118" width="90" height="42" rx="8" fill={c.mute} />
          <rect x="104" y="170" width="60" height="34" rx="8" fill={c.mute} />
        </Window>
      </Part>
      <Part i={2}>
        <circle cx="256" cy="186" r="52" fill={c.sun} opacity=".28" />
        <circle cx="256" cy="186" r="35" fill={c.coral} opacity=".34" />
        <rect x="230" y="175" width="52" height="22" rx="11" fill={c.d1} />
      </Part>
      <Part i={3}>
        <Way d="M226 170C196 150 176 134 158 112" />
      </Part>
      <Part i={4} lift>
        <rect x="118" y="75" width="60" height="25" rx="12.5" fill={c.d1} />
        <path d="M137 87.500h22M152 80.500l7 7-7 7" {...line} stroke={c.on} strokeWidth="3.4" />
      </Part>
    </>,
    // The same parts, arranged for three customers.
    <>
      {[
        [66, [[0, 0, 64, 24, c.d1], [0, 30, 29, 38, c.d2], [35, 30, 29, 38, c.sun]]],
        [158, [[0, 0, 29, 68, c.d2], [35, 0, 29, 31, c.sun], [35, 37, 29, 31, c.d1]]],
        [250, [[0, 0, 64, 31, c.sun], [0, 37, 38, 31, c.d1], [44, 37, 20, 31, c.d2]]],
      ].map(([x, blocks], i) => (
        <Part key={i} i={i} lift={i === 1}>
          <Window x={x as number} y={40} w={84} h={108}>
            {(blocks as [number, number, number, number, string][]).map(([bx, by, w, h, fill]) => (
              <rect key={fill} x={(x as number) + 10 + bx} y={68 + by} width={w} height={h} rx="5" fill={fill} />
            ))}
          </Window>
          <Person x={(x as number) + 42} y={203} s={1.05} fill={[c.d1, c.d2, c.d1][i]} />
        </Part>
      ))}
    </>,
    // A finding, its approval, and the change it becomes.
    <>
      <Way d="M150 132h24M230 132h28" />
      <Part>
        <Card x={54} y={86} w={92} h={92} r={16}>
          {[22, 34, 28, 56].map((h, i) => (
            <rect key={i} x={71 + i * 16} y={162 - h} width="10" height={h} rx="4" fill={i === 3 ? c.sun : c.d2} />
          ))}
        </Card>
      </Part>
      <Part i={2} lift>
        <Sign x={202} y={132} r={28} fill={c.leaf} kind="check" />
      </Part>
      <Part i={3}>
        <Card x={262} y={78} w={92} h={108} r={16}>
          <Branch x={308} y={130} s={1.15} />
        </Card>
      </Part>
      <Star x={202} y={66} s={0.9} />
      <Dot x={174} y={196} />
    </>,
  ],
  Apogee: [
    // Saturn V (110.6 m) and Falcon 9 (70 m), at the same scale of height. A mark is ten metres.
    <>
      <path d="M84 226V35" {...line} stroke={c.d2} strokeWidth="3" />
      {Array.from({ length: 13 }, (_, k) => (
        <path key={k} d={`M84 ${226 - k * 15.9}h${k % 5 ? 9 : 18}`} {...line} stroke={c.d2} strokeWidth="3" />
      ))}
      <path d="M60 229.500H340" {...line} stroke={c.d1} strokeWidth="5" />
      <Part i={1}>
        <g transform="translate(180 226)">
          <path d="M-20 0l-11 0 11-20ZM20 0l11 0-11-20Z" fill={c.d1} />
          <path d="M-20-6H20V-66H-20Z" fill={c.paper} />
          <path d="M-20-104H20V-66H-20Z" fill={c.paper} />
          <path d="M-20-104H20L12-114H-12Z" fill={c.mute} />
          <path d="M-12-138H12V-114H-12Z" fill={c.paper} />
          <path d="M-12-138H12L6-154H-6Z" fill={c.d2} />
          <path d="M-6-154H6V-162L0-168-6-162Z" fill={c.paper} />
          <path d="M0-168V-176" {...line} stroke={c.d1} strokeWidth="2.6" />
          <path d="M-20-66H20V-72H-20ZM-20-6H20V-12H-20ZM-20-60H-8V-34H-20ZM8-34H20V-12H8Z" fill={c.d1} />
          <rect x="-13" y="-98" width="26" height="12" rx="6" fill={c.sun} />
          <rect x="-13" y="-84" width="26" height="9" rx="4.500" fill={c.d2} />
        </g>
      </Part>
      <Part i={3} lift>
        <g transform="translate(272 226)">
          <path d="M-8-6-16 0M8-6 16 0" {...line} stroke={c.d1} strokeWidth="4" />
          <path d="M-8-4H8V-86H-8Z" fill={c.paper} />
          <path d="M-8-68H8V-59H-8ZM-8-4H8V-12H-8Z" fill={c.d1} />
          <path d="M-11-86H11V-98C11-105 5-110 0-111.400-5-110-11-105-11-98Z" fill={c.coral} />
        </g>
      </Part>
      <Star x={322} y={70} s={0.8} />
      <Dot x={236} y={52} r={4} />
    </>,
    // A flight past a bird, a satellite and a meteoroid.
    <>
      <path d="M62 226C130 214 212 178 252 118" {...line} stroke={c.d3} strokeWidth="26" />
      <path d="M96 214C150 198 206 168 240 124" {...line} stroke={c.sun} strokeWidth="9" />
      <Part i={3} lift>
        <g transform="translate(272 88) rotate(38)">
          <path d="M-17 14-30 34l17-4ZM17 14 30 34l-17-4Z" fill={c.d1} />
          <path d="M0-46C16-32 19-10 14 30H-14C-19-10-16-32 0-46Z" fill={c.paper} />
          <path d="M0-46C7-40 11.500-32 14-24H-14C-11.500-32-7-40 0-46Z" fill={c.d1} />
          <circle cy="-6" r="7" fill={c.d2} />
          <path d="M-8 30H8L0 48Z" fill={c.coral} />
        </g>
      </Part>
      <Part i={1}>
        <path d="M84 112c8-12 20-12 26 0 6-12 18-12 26 0" {...line} stroke={c.d1} strokeWidth="6" />
      </Part>
      <Part i={2}>
        <g transform="translate(318 190) rotate(-18)">
          <path d="M-46-11h26v22h-26ZM20-11h26v22H20Z" fill={c.d1} />
          <path d="M-20 0H20" stroke={c.d1} strokeWidth="5" />
          <rect x="-13" y="-15" width="26" height="30" rx="6" fill={c.paper} />
          <circle r="5" fill={c.sun} />
        </g>
      </Part>
      <Part i={2}>
        <path d="M196 38 168 62" {...line} stroke={c.coral} strokeWidth="13" opacity=".4" />
        <circle cx="164" cy="66" r="14" fill={c.coral} />
        <circle cx="160" cy="63" r="3.500" fill={c.paper} opacity=".6" />
      </Part>
      <Star x={340} y={48} s={0.8} />
      <Dot x={60} y={60} r={4} />
    </>,
    // The places are the server's to give.
    <>
      {[
        [122, 62, c.d2, "2"],
        [200, 96, c.d1, "1"],
        [278, 44, c.d3, "3"],
      ].map(([x, h, fill, n], i) => (
        <Part key={n} i={[1, 2, 0][i]}>
          <path d={`M${+x - 37} 226V${226 - +h + 12}a12 12 0 0 1 12-12h50a12 12 0 0 1 12 12V226Z`} fill={fill as string} />
          <text x={x} y={226 - +h + 34} textAnchor="middle" fontSize="24" fontWeight="600" fill={i === 1 ? c.on : c.deep}>
            {n}
          </text>
        </Part>
      ))}
      <Part i={4} lift>
        <path d="M200 26c14 10 26 13 40 14v28c0 24-18 38-40 47-22-9-40-23-40-47V40c14-1 26-4 40-14Z" fill={c.cast} transform="translate(0 6)" />
        <path d="M200 26c14 10 26 13 40 14v28c0 24-18 38-40 47-22-9-40-23-40-47V40c14-1 26-4 40-14Z" fill={c.paper} />
        <Sign x={200} y={70} r={21} fill={c.leaf} kind="check" />
      </Part>
      <Part i={3}>
        <Sign x={306} y={128} r={15} fill={c.coral} kind="cross" />
      </Part>
      <Star x={104} y={106} s={0.9} />
    </>,
  ],
  Kinetiq: [
    // The phone watches a curl and keeps count.
    <>
      <Part>
        <rect x="140" y="31" width="120" height="212" rx="22" fill={c.cast} />
        <rect x="140" y="24" width="120" height="212" rx="22" fill={c.deep} />
        <rect x="148" y="32" width="104" height="196" rx="15" fill={c.paper} />
      </Part>
      <Part i={1}>
        <g {...line} stroke={c.d2} strokeWidth="9">
          <path d="M194 100v52l-15 28v28M194 152l17 27v29M194 104l-21 20v26M194 104l22 22" />
          <circle cx="194" cy="76" r="12" fill={c.d1} stroke="none" />
          {["194 104", "194 152", "173 124", "179 180", "211 179"].map((p) => (
            <circle key={p} cx={p.split(" ")[0]} cy={p.split(" ")[1]} r="6" fill={c.d1} stroke="none" />
          ))}
        </g>
      </Part>
      <Part i={2} lift>
        <path d="M216 126 230 98" {...line} stroke={c.d2} strokeWidth="9" />
        <circle cx="216" cy="126" r="6" fill={c.d1} />
        <path d="M220 90l22 10" {...line} stroke={c.line} strokeWidth="5" />
        <path d="M217 82l-6 13M246 95l-6 13" {...line} stroke={c.line} strokeWidth="9" />
      </Part>
      <Part i={4}>
        <circle cx="284" cy="70" r="30" fill={c.sun} />
        <text x="284" y="80" textAnchor="middle" fontSize="28" fontWeight="600" fill="#3a2a00">
          12
        </text>
      </Part>
      <path d="M282 122c10 14 10 34 0 48M300 112c16 22 16 46 0 68" {...line} stroke={c.d2} strokeWidth="5" />
      <Dot x={104} y={92} r={7} />
      <Dot x={92} y={180} r={4.5} fill={c.d1} />
    </>,
    // Twelve sessions: seven used, two booked, three left.
    <Part>
      <Card x={86} y={42} w={228} h={176} r={20} />
      {Array.from({ length: 12 }, (_, k) => {
        const [x, y] = [122 + (k % 4) * 52, 82 + Math.floor(k / 4) * 48];
        return (
          <Part key={k} i={k * 0.6 + 1} lift={k === 8}>
            {k < 7 ? (
              <Sign x={x} y={y} r={17} fill={c.d1} kind="check" ink={c.on} />
            ) : k < 9 ? (
              <circle cx={x} cy={y} r="17" fill={c.sun} />
            ) : (
              <circle cx={x} cy={y} r="15" fill="none" stroke={c.d3} strokeWidth="4" />
            )}
          </Part>
        );
      })}
    </Part>,
    // One calendar, three clocks.
    <>
      <Part>
        <Card x={104} y={84} w={192} h={140} r={16}>
          <path d="M104 116v-16a16 16 0 0 1 16-16h160a16 16 0 0 1 16 16v16Z" fill={c.d1} />
          {Array.from({ length: 12 }, (_, k) => (
            <rect key={k} x={120 + (k % 4) * 41} y={128 + Math.floor(k / 4) * 30} width="35" height="22" rx="6" fill={[1, 6, 11].includes(k) ? c.d2 : k === 4 ? c.sun : c.mute} />
          ))}
        </Card>
      </Part>
      {[
        [120, "M0 0V-13M0 0 9 5"],
        [200, "M0 0V-13M0 0-10 0"],
        [280, "M0 0V-13M0 0 5-9"],
      ].map(([x, hands], i) => (
        <Part key={i} i={i + 1} lift={i === 1}>
          <circle cx={x} cy="67" r="29" fill={c.cast} />
          <circle cx={x} cy="62" r="29" fill={c.d1} />
          <circle cx={x} cy="62" r="22" fill={c.paper} />
          <path d={hands as string} transform={`translate(${x} 62)`} {...line} stroke={c.d1} strokeWidth="4" />
        </Part>
      ))}
    </>,
  ],
  Sightglass: [
    // The day as a map of time, and its score.
    <>
      <Part>
        <Window x={76} y={38} w={232} h={180} r={14}>
          <rect x="92" y="66" width="106" height="78" rx="9" fill={c.d1} />
          <rect x="92" y="150" width="62" height="52" rx="9" fill={c.d2} />
          <rect x="160" y="150" width="38" height="52" rx="9" fill={c.d3} />
          <rect x="204" y="66" width="88" height="48" rx="9" fill={c.d2} />
          <rect x="204" y="120" width="42" height="82" rx="9" fill={c.sun} />
          <rect x="252" y="120" width="40" height="82" rx="9" fill={c.d3} />
        </Window>
      </Part>
      <Part i={3} lift>
        <circle cx="306" cy="194" r="38" fill={c.cast} />
        <circle cx="306" cy="188" r="38" fill={c.paper} />
        <circle cx="306" cy="188" r="25" fill="none" stroke={c.d3} strokeWidth="9" />
        <circle cx="306" cy="188" r="25" {...line} stroke={c.d1} strokeWidth="9" pathLength="100" strokeDasharray="76 100" transform="rotate(-90 306 188)" />
      </Part>
      <Dot x={52} y={96} r={6} />
    </>,
    // An open hour between two meetings.
    <>
      <path d="M60 206H340" {...line} stroke={c.d2} strokeWidth="4" />
      {Array.from({ length: 9 }, (_, k) => (
        <path key={k} d={`M${72 + k * 32} 206v${k % 2 ? 8 : 14}`} {...line} stroke={c.d2} strokeWidth="4" />
      ))}
      {[62, 256].map((x, i) => (
        <Part key={x} i={i}>
          <Card x={x} y={84} w={82} h={104} r={14}>
            <Person x={x + 28} y={126} s={0.72} fill={c.d2} />
            <Person x={x + 55} y={126} s={0.72} fill={c.d3} />
            <Lines x={x + 16} y={154} w={[50, 34]} gap={13} />
          </Card>
        </Part>
      ))}
      <Part i={2} lift>
        <rect x="156" y="62" width="88" height="126" rx="16" fill={c.paper} opacity=".55" />
        <rect x="156" y="62" width="88" height="126" rx="16" fill="none" stroke={c.d1} strokeWidth="4" strokeDasharray="1 9" strokeLinecap="round" />
        <Sign x={200} y={125} r={27} fill={c.d1} kind="play" ink={c.on} />
      </Part>
      <Star x={262} y={52} s={0.9} />
    </>,
    // The hours that are strongest.
    <>
      <Part>
        <Card x={76} y={58} w={248} h={158} r={18} />
        <rect x="168" y="76" width="64" height="122" rx="12" fill={c.d3} opacity=".7" />
        <path d="M94 184C126 184 134 176 152 142 170 106 182 100 200 100s30 8 46 42c12 26 30 26 60 30v18a8 8 0 0 1-8 8H102a8 8 0 0 1-8-8Z" fill={c.d2} opacity=".55" />
        <path d="M94 184C126 184 134 176 152 142 170 106 182 100 200 100s30 8 46 42c12 26 30 26 60 30" {...line} stroke={c.d1} strokeWidth="6" />
      </Part>
      <Part i={2} lift>
        <g transform="translate(200 62)">
          {Array.from({ length: 8 }, (_, k) => (
            <path key={k} d="M0-29V-35" transform={`rotate(${k * 45})`} {...line} stroke={c.sun} strokeWidth="6" />
          ))}
          <circle r="21" fill={c.sun} />
        </g>
      </Part>
      <Part i={3}>
        <circle cx="200" cy="100" r="8" fill={c.paper} stroke={c.d1} strokeWidth="5" />
      </Part>
    </>,
  ],
  BuildBoard: [
    // What is drawn is the code.
    <>
      <Part>
        <Window x={62} y={40} w={176} h={142} r={14}>
          <rect x="80" y="70" width="64" height="94" rx="9" fill={c.d3} />
          <rect x="154" y="70" width="66" height="26" rx="8" fill={c.mute} />
          <rect x="154" y="106" width="58" height="26" rx="13" fill={c.d1} />
          <path d="M148 100h70v38h-70Z" fill="none" stroke={c.sun} strokeWidth="3" />
          {["148 100", "218 100", "148 138", "218 138"].map((p) => (
            <rect key={p} x={+p.split(" ")[0] - 4.5} y={+p.split(" ")[1] - 4.5} width="9" height="9" rx="2.500" fill={c.paper} stroke={c.sun} strokeWidth="3" />
          ))}
        </Window>
      </Part>
      <Part i={2} lift>
        <Window x={196} y={126} w={146} h={104} r={14} fill={c.deep} bar={c.d2}>
          <Lines x={214} y={156} w={[30]} h={8} fill={c.sun} />
          <Lines x={250} y={156} w={[54]} h={8} fill="var(--glow)" />
          <Lines x={228} y={175} w={[70]} h={8} fill="#fff" />
          <Lines x={228} y={194} w={[40]} h={8} fill="var(--glow)" />
          <Lines x={274} y={194} w={[34]} h={8} fill={c.coral} />
        </Window>
      </Part>
      <Dot x={300} y={76} r={7} />
      <Star x={104} y={214} s={0.9} />
    </>,
    // Real data, one card for every item.
    <>
      <Way d="M170 132H208M170 116C190 108 190 78 208 74M170 148c20 8 20 38 38 42" />
      <Part>
        <path d="M72 88v96c0 13 21 23 47 23s47-10 47-23V88Z" fill={c.d1} />
        <path d="M72 120c0 13 21 23 47 23s47-10 47-23M72 152c0 13 21 23 47 23s47-10 47-23" fill="none" stroke="var(--t)" strokeWidth="5" />
        <ellipse cx="119" cy="86" rx="47" ry="22" fill={c.d2} />
      </Part>
      {[42, 104, 166].map((y, i) => (
        <Part key={y} i={i + 1} lift={i === 1}>
          <Card x={218} y={y} w={124} h={52} r={14}>
            <circle cx="245" cy={y + 26} r="14" fill={[c.sun, c.d2, c.coral][i]} />
            <Lines x={270} y={y + 15} w={[[52, 36], [44, 54], [54, 30]][i]} gap={15} />
          </Card>
        </Part>
      ))}
    </>,
    // Screens, a flow and a sequence, in one folder.
    <>
      <path d="M82 92a14 14 0 0 1 14-14h58l18 20h132a14 14 0 0 1 14 14v100a14 14 0 0 1-14 14H96a14 14 0 0 1-14-14Z" fill={c.d1} />
      <Part i={1}>
        <g transform="rotate(-9 142 110)">
          <Card x={102} y={48} w={84} h={112}>
            <rect x="114" y="62" width="60" height="26" rx="6" fill={c.d2} />
            <rect x="114" y="94" width="27" height="26" rx="6" fill={c.d3} />
            <rect x="147" y="94" width="27" height="26" rx="6" fill={c.sun} />
          </Card>
        </g>
      </Part>
      <Part i={3}>
        <g transform="rotate(9 258 110)">
          <Card x={214} y={48} w={84} h={112}>
            <path d="M232 64v66M256 64v66M280 64v66" {...line} stroke={c.mute} strokeWidth="4" />
            <path d="M232 78h22M256 94h22M278 110h-44" {...line} stroke={c.d1} strokeWidth="5" />
          </Card>
        </g>
      </Part>
      <Part i={2} lift>
        <Card x={156} y={32} w={88} h={120}>
          <path d="M200 62 178 96M200 62l22 34" {...line} stroke={c.d2} strokeWidth="5" />
          <circle cx="200" cy="58" r="11" fill={c.d1} />
          <circle cx="177" cy="98" r="10" fill={c.sun} />
          <circle cx="223" cy="98" r="10" fill={c.coral} />
        </Card>
      </Part>
      <path d="M72 138a13 13 0 0 1 13-13h230a13 13 0 0 1 13 14l-8 76a14 14 0 0 1-14 13H94a14 14 0 0 1-14-13Z" fill={c.d2} />
    </>,
  ],
  OpenHub: [
    // A codebase, and one file of it in plain words.
    <>
      <Part>
        <Window x={64} y={40} w={204} h={180} r={14}>
          {[
            [0, c.d1, 58],
            [18, c.d2, 72],
            [18, c.d2, 50],
            [36, c.sun, 64],
            [0, c.d1, 44],
          ].map(([dx, fill, w], i) => (
            <g key={i}>
              <path d={`M${84 + +dx} ${72 + i * 27}a3 3 0 0 1 3-3h7l4 4h9a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H${87 + +dx}a3 3 0 0 1-3-3Z`} fill={fill as string} />
              <rect x={120 + +dx} y={76 + i * 27} width={w} height="7" rx="3.500" fill={c.mute} />
            </g>
          ))}
        </Window>
      </Part>
      <Part i={2} lift>
        <path d="M226 92h98a18 18 0 0 1 18 18v52a18 18 0 0 1-18 18h-74l-22 20v-20h-2a18 18 0 0 1-18-18v-52a18 18 0 0 1 18-18Z" fill={c.cast} transform="translate(0 6)" />
        <path d="M226 92h98a18 18 0 0 1 18 18v52a18 18 0 0 1-18 18h-74l-22 20v-20h-2a18 18 0 0 1-18-18v-52a18 18 0 0 1 18-18Z" fill={c.d1} />
        <Lines x={228} y={114} w={[92, 76, 50]} gap={17} h={8} fill={c.on} />
      </Part>
      <Star x={318} y={68} s={1.1} />
    </>,
    // The seat by the window, and everything already on the disk.
    <>
      <clipPath id="cabin">
        <rect x="142" y="42" width="116" height="176" rx="54" />
      </clipPath>
      <rect x="126" y="33" width="148" height="208" rx="70" fill={c.cast} />
      <rect x="126" y="26" width="148" height="208" rx="70" fill={c.paper} />
      <g clipPath="url(#cabin)">
        <rect x="142" y="42" width="116" height="176" fill={c.d3} />
        <circle cx="222" cy="86" r="19" fill={c.sun} />
        <g className="lift">
          <path d="M136 152a17 17 0 0 1 22-20 24 24 0 0 1 46 2 16 16 0 0 1 10 30H146a14 14 0 0 1-10-12Z" fill={c.on} />
        </g>
        <path d="M142 218V188L268 168v50Z" fill={c.d1} />
        <path d="M142 218v-16l126-18v34Z" fill={c.d2} />
      </g>
      <Part i={2}>
        <Card x={254} y={150} w={90} h={70} r={14}>
          <Lines x={270} y={168} w={[58, 40]} gap={15} />
          <circle cx="275" cy="205" r="4.500" fill={c.d1} />
        </Card>
        <Sign x={336} y={152} r={16} fill={c.leaf} kind="check" />
      </Part>
      <Dot x={92} y={92} r={7} />
      <Dot x={84} y={172} r={4.5} fill={c.d1} />
    </>,
    // A change, line by line, and the risk in it.
    <>
      <Part>
        <Card x={136} y={38} w={188} h={188} r={16}>
          <Lines x={156} y={60} w={[84]} h={9} fill={c.d1} />
          {[c.mute, c.leaf, c.leaf, c.coral, c.mute, c.leaf].map((fill, i) => (
            <g key={i}>
              {fill !== c.mute && <rect x="146" y={81 + i * 22} width="168" height="19" rx="5" fill={fill} opacity=".18" />}
              <rect x="156" y={87 + i * 22} width={[120, 132, 96, 110, 76, 104][i]} height="7" rx="3.500" fill={fill} />
            </g>
          ))}
        </Card>
      </Part>
      <Part i={2}>
        <circle cx="112" cy="139" r="46" fill={c.cast} />
        <circle cx="112" cy="132" r="46" fill={c.d1} />
        <Branch x={112} y={131} s={0.95} color={c.on} end={c.sun} />
      </Part>
      <Part i={4} lift>
        <Sign x={322} y={64} r={22} fill={c.sun} kind="bang" ink="#3a2a00" />
      </Part>
    </>,
  ],
};
