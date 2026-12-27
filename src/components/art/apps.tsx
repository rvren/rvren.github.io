import type { ReactNode } from "react";
import { arc, box, Clay, Cut, Dip, Etch, From, Glass, Person, polar, poly, ring, Sign, Text, words } from "./kit";

const range = (count: number) => Array.from({ length: count }, (_, k) => k);
/** A point on a sheet that is seen from above and to the side. */
const sheet = (y: number) => (u: number, v: number) => `${(200 + (u - v) * 1.18).toFixed(1)} ${(y + (u + v) * 0.42).toFixed(1)}`;
/** How strong each half hour is, round the dial of a clock. */
const hours = [28, 22, 18, 16, 20, 26, 30, 26, 22, 18, 16, 14, 14, 16, 18, 22, 28, 34, 48, 56, 58, 50, 38, 32];
const spokes = (strong: boolean) =>
  hours.map((h, k) => (h > 40 === strong ? `M${polar(208, 138, 62, k * 15)}L${polar(208, 138, 62 + h, k * 15)}` : "")).join("");

/** The drawings of each app, one for each of its `useCases` and in the same order. */
export const art: Record<string, ReactNode[]> = {
  Sightglass: [
    // The day as a map of time, and its score.
    <From x={48}>
      <Clay d={box(48, 26, 220, 212, 34)} />
      <Dip d={box(172, 44, 78, 48, 14)} />
      <Dip d={box(66, 146, 46, 74, 14)} />
      <Dip d={box(122, 188, 60, 32, 12)} />
      <Glass i={1} d={box(66, 44, 96, 92, 18)} />
      <Clay i={2} d={box(172, 102, 78, 34, 13)} />
      <Clay i={3} d={box(122, 146, 60, 32, 12)} />
      <Clay i={4} d={ring(284, 176, 68)} />
      <Dip line={17} d={ring(284, 176, 46)} />
      <Glass i={5} line={17} d={arc(284, 176, 46, 0, 281)} />
    </From>,
    // An open hour between two meetings.
    <From x={24}>
      <Clay d={box(24, 46, 352, 122, 40)} />
      <Dip d={box(40, 62, 98, 90, 26)} />
      <Dip d={box(262, 62, 98, 90, 26)} />
      {[68, 110, 290, 332].map((x, i) => (
        <Person key={x} x={x} y={106} s={0.72} i={i + 1} />
      ))}
      <Glass i={5} d={ring(200, 107, 44)}>
        <path d="M188 87 222 107 188 127Z" className="po-fill" />
      </Glass>
      <Clay i={1} d={box(24, 194, 352, 38, 19)} />
      <Dip line={14} d="M46 213H354" />
      <Glass i={6} line={14} d="M160 213H240" />
    </From>,
    // The hours that are strongest, round a clock.
    <From x={92}>
      <Clay i={0} line={13} d={spokes(false)} />
      <Glass i={2} line={13} d={spokes(true)} />
      <Clay i={1} d={ring(208, 138, 46)} />
      <Glass i={4} line={8} d={`M208 138L${polar(208, 138, 20, 298)}M208 138V108`} />
    </From>,
  ],
  Kinetiq: [
    // The phone watches a lift and keeps count.
    <From x={88}>
      <Clay d={box(88, 14, 132, 236, 32)} />
      <path d={box(99, 25, 110, 214, 22)} className="po-screen" />
      <g className="po-live">
        <path d={ring(150, 82, 14)} className="po-fill" />
        <path d="M150 108v46l-15 27v30M150 154l16 26v31M150 111l-22 21v26M150 111l27 18 12-32" />
      </g>
      <g transform="rotate(-24 252 142)">
        <Clay i={2} over d={box(192, 133, 120, 18, 9)} />
        <Glass i={3} d={`${box(186, 116, 17, 52, 8)}${box(205, 105, 18, 74, 9)}${box(281, 105, 18, 74, 9)}${box(301, 116, 17, 52, 8)}`} />
      </g>
      <Clay i={5} d={box(240, 30, 96, 60, 30)}>
        <Text x={288} y={73} size={38}>12</Text>
      </Clay>
    </From>,
    // Twelve sessions: seven used, two booked, three left.
    <From x={66}>
      <Clay d={box(66, 18, 268, 228, 46)} />
      {range(12).map((k) => {
        const [x, y] = [113 + (k % 4) * 58, 69 + Math.floor(k / 4) * 63];
        return (
          <g key={k}>
            <Dip d={ring(x, y, 23)} />
            {k < 7 && <Glass i={k + 1} d={ring(x, y, 19)} />}
            {(k === 7 || k === 8) && <Clay i={k + 1} d={ring(x, y, 19)} />}
          </g>
        );
      })}
    </From>,
    // Three clocks for one hour.
    <From x={46}>
      {[
        { x: 112, y: 104, r: 66, hands: "M0 0V-32M0 0 20 12" },
        { x: 292, y: 108, r: 66, hands: "M0 0V-32M0 0-23 0" },
        { x: 202, y: 158, r: 84, hands: "M0 0V-43M0 0 23-23" },
      ].map(({ x, y, r, hands }, i) => (
        <g key={x}>
          <Clay i={i * 2} d={ring(x, y, r)} />
          <path d={ring(x, y, r * 0.79)} className="po-face" />
          <Etch line={4} d={[0, 90, 180, 270].map((a) => `M${polar(x, y, r * 0.62, a)}L${polar(x, y, r * 0.69, a)}`).join("")} />
          <g transform={`translate(${x} ${y})`}>
            <Glass i={i * 2 + 1} line={9} d={hands} />
          </g>
        </g>
      ))}
    </From>,
  ],
  plinth: [
    // Heat over the part everybody uses, and the better place for it.
    <From x={42}>
      <Clay d={box(42, 20, 316, 224, 36)} />
      <Dip d={box(62, 40, 276, 62, 22)} />
      <Dip d={box(62, 116, 110, 108, 22)} />
      <Clay i={1} d={box(186, 116, 152, 30, 14)} />
      <path d={ring(274, 186, 56)} className="po-heat" />
      <path d={ring(274, 186, 41)} className="po-heat" />
      <Glass i={3} d={box(238, 168, 72, 36, 18)} />
      <Glass i={5} pale d={box(74, 53, 72, 36, 18)} />
      <Glass i={4} line={9} d="M226 178C190 170 150 150 124 108M108 122 122 104 142 114" />
    </From>,
    // The same parts, arranged for three customers.
    <From x={26}>
      {[
        { x: 26, a: [12, 12, 84, 42], b: [12, 64, 37, 58], c: [59, 64, 37, 58] },
        { x: 146, a: [59, 12, 37, 110], b: [12, 12, 37, 50], c: [12, 72, 37, 50] },
        { x: 266, a: [12, 80, 84, 42], b: [12, 12, 50, 58], c: [72, 12, 24, 58] },
      ].map(({ x, a, b, c }, i) => {
        const part = ([u, v, w, h]: number[]) => box(x + u, 18 + v, w, h, 11);
        return (
          <g key={x}>
            <Clay i={i * 2} d={box(x, 18, 108, 134, 24)} />
            <Dip d={part(c)} />
            <Clay i={i * 2 + 1} d={part(b)} />
            <Glass i={i * 2 + 2} d={part(a)} />
            <Person x={x + 54} y={206} s={0.92} i={i * 2 + 2} />
          </g>
        );
      })}
    </From>,
    // A finding, its approval, and the change it becomes.
    <From x={22}>
      <Clay line={13} d="M120 132H280" />
      <Clay i={0} d={box(22, 74, 112, 116, 30)} />
      <Dip d={`${box(42, 138, 16, 32, 7)}${box(64, 122, 16, 48, 7)}`} />
      <Glass i={1} d={box(97, 94, 18, 76, 8)} />
      <Clay i={2} d={ring(200, 132, 58)} />
      <Sign i={3} x={200} y={132} r={41} kind="check" />
      <Clay i={4} d={box(266, 74, 112, 116, 30)} />
      <Dip line={9} d="M302 104V160M342 104C342 138 302 124 302 156" />
      <Clay i={5} d={`${ring(302, 102, 12)}${ring(342, 102, 12)}`} />
      <Glass i={6} d={ring(302, 164, 14)} />
    </From>,
  ],
  Windtunnel: [
    // A short requirement, and the risk and the question found in it.
    <From x={74}>
      <Clay d={box(74, 14, 176, 236, 32)}>
        <Etch line={9} d="M98 46h60" />
        <Etch d={words(98, 74, [124, 104, 124, 70, 124, 96, 124, 56], 21)} />
      </Clay>
      <Glass i={2} pale d={box(90, 84, 122, 22, 11)} />
      <Glass i={3} pale d={box(90, 168, 122, 22, 11)} />
      <Sign i={4} x={272} y={84} r={43} kind="ask" of={Clay} />
      <Sign i={5} x={272} y={182} r={43} kind="bang" />
    </From>,
    // Three services that each pass, and what goes wrong between two of them.
    <From x={34}>
      <Clay line={12} d="M100 76H300M118 92 192 196M282 92 208 196" />
      {[[84, 76], [316, 76], [200, 200]].map(([x, y], i) => (
        <Clay key={x} i={i + 1} d={box(x - 50, y - 42, 100, 84, 26)}>
          <Etch d={words(x - 30, y - 18, [42, 26], 17)} />
          <path d={`M${x + 8} ${y + 15}l7 7 14-16`} className="po-ink" strokeWidth={7} />
        </Clay>
      ))}
      <path d={ring(200, 76, 56)} className="po-heat" />
      <Sign i={5} x={200} y={76} r={39} kind="bang" />
    </From>,
    // One cable pulled out, and the customer at the end of the line.
    <From x={20}>
      <Clay line={11} d="M110 132H150M262 132H308" />
      {[70, 114, 158].map((y, i) => (
        <Clay key={y} i={i} d={box(20, y, 104, 38, 15)}>
          <Etch d={`M40 ${y + 19}h34`} />
          <path d={ring(102, y + 19, 5.5)} className="po-dot" />
        </Clay>
      ))}
      <Etch line={8} d="M196 121h20M196 143h20" />
      <Glass i={4} d="M154 104h18a28 28 0 0 1 0 56h-18a10 10 0 0 1-10-10v-36a10 10 0 0 1 10-10Z" />
      <Clay i={3} d="M260 104h-14a28 28 0 0 0 0 56h14a10 10 0 0 0 10-10v-36a10 10 0 0 0-10-10Z" />
      <Dip line={7} d="M230 121h10M230 143h10" />
      <Glass i={6} line={6} d="M210 98 202 80M218 96V74M210 166l-8 18M218 168v22" />
      <Person i={5} x={334} y={122} s={1.42} />
    </From>,
  ],
  Apogee: [
    // Saturn V (110.6 m) and Falcon 9 (70 m), at the same scale of height. A mark is ten metres.
    <From x={66}>
      <Clay d={box(66, 14, 46, 232, 16)}>
        <Etch line={4} d={range(12).map((k) => `M78 ${240 - k * 20}h${k % 5 ? 10 : 20}`).join("")} />
      </Clay>
      <Glass i={2} soft={6} d="M168 208 148 234V237H168ZM224 208 244 234V237H224Z" />
      <Clay i={1} over d="M170 240a4 4 0 0 1-4-4V112C166 104 178 104 178 94V72C178 62 185 62 185 52V44C185 38 193 38 193.5 32V22a2.5 2.5 0 0 1 5 0V32C199 38 207 38 207 44V52C207 62 214 62 214 72V94C214 104 226 104 226 112V236a4 4 0 0 1-4 4Z" />
      <Glass i={3} d="M166 156V112C166 109 167.5 107 170 105.5H222C224.5 107 226 109 226 112V156Z" />
      <Dip d="M166 168h60v7h-60ZM178 76h36v6h-36Z" />
      <Glass i={4} d="M284 240a4 4 0 0 1-4-4V138L276.5 131V124C276.5 113 284 104 293 100 302 104 309.5 113 309.5 124V131L306 138V236a4 4 0 0 1-4 4Z">
        <Cut line={4} d="M282 156h22M282 164h22" />
      </Glass>
    </From>,
    // A flight past a bird, a satellite and a meteoroid.
    <From x={22}>
      <Clay d="M22 262C62 214 128 190 200 190S338 214 378 262Z" />
      <Dip d={`${ring(140, 228, 13)}${ring(262, 236, 17)}${ring(206, 216, 8)}`} />
      <g transform="translate(208 98) rotate(32)">
        <Glass i={1} soft={8} d="M-22 22-42 48V60L-20 50ZM22 22 42 48V60L20 50Z" />
        <Glass i={5} pale soft={6} d="M-11 60 0 92 11 60Z" />
        <Clay i={2} over d="M-26 46V-14C-26-48-12-70 0-80 12-70 26-48 26-14V46a12 12 0 0 1-12 12H-14a12 12 0 0 1-12-12Z" />
        <Glass i={3} d={ring(0, -10, 13)} />
      </g>
      <Glass i={4} line={9} d="M34 128C46 110 62 112 70 130 78 112 94 110 106 128" />
      <g transform="translate(336 128) rotate(-18)">
        <Clay i={4} line={7} d="M-30 0H30" />
        <Glass i={5} d={`${box(-54, -15, 34, 30, 7)}${box(20, -15, 34, 30, 7)}`} />
        <Clay i={5} over d={box(-15, -20, 30, 40, 10)} />
      </g>
      <Glass i={7} pale soft={4} d="M72 32 128 4 106 66Z" />
      <Clay i={6} over d={ring(84, 52, 25)} />
      <Dip d={`${ring(76, 46, 6)}${ring(92, 60, 5)}`} />
    </From>,
    // The places are the server's to give.
    <From x={50}>
      <Clay i={0} d={box(50, 172, 104, 72, 20)}>
        <Text x={99} y={222} size={36}>2</Text>
      </Clay>
      <Clay i={1} d={box(246, 190, 104, 54, 20)}>
        <Text x={301} y={230} size={34}>3</Text>
      </Clay>
      <Clay i={2} d={box(144, 150, 112, 94, 22)}>
        <Text x={200} y={213} size={44}>1</Text>
      </Clay>
      <Glass i={4} soft={12} d="M200 24C216 36 234 41 250 41V82C250 108 228 126 200 136 172 126 150 108 150 82V41C166 41 184 36 200 24Z">
        <Cut line={11} d="M178 79l16 16 30-33" />
      </Glass>
    </From>,
  ],
  BuildBoard: [
    // What is drawn is the code.
    <From x={34}>
      <Clay d={box(34, 20, 332, 224, 36)}>
        <Etch line={8} d={words(66, 58, [104, 70])} />
        <Etch d={words(66, 182, [104, 86, 54], 17)} />
      </Clay>
      <Glass i={2} d={box(66, 104, 106, 48, 24)} />
      <Clay i={3} over d={["60 98", "166 98", "60 146", "166 146"].map((p) => box(+p.split(" ")[0], +p.split(" ")[1], 12, 12, 4)).join("")} />
      <path d={box(206, 38, 142, 188, 24)} className="po-screen" />
      <g className="po-live">
        <path d="M236 60l-9 9 9 9M256 60l9 9-9 9" />
        <path d="M228 100h52M242 118h76M242 136h44M242 154h62M228 172h40M228 198h74" />
      </g>
    </From>,
    // Real data, one card for every item.
    <From x={38}>
      <Clay line={9} d="M130 132C180 132 180 52 226 52M130 132H226M130 132C180 132 180 212 226 212" />
      <Clay i={0} d="M38 66V198c0 14 27 26 60 26s60-12 60-26V66Z" />
      <Glass i={2} d="M38 104c0 14 27 26 60 26s60-12 60-26V146c0 14-27 26-60 26s-60-12-60-26Z" />
      <Clay i={1} d="M38 66a60 26 0 1 1 120 0 60 26 0 1 1-120 0Z" />
      {[18, 98, 178].map((y, i) => (
        <g key={y}>
          <Clay i={i + 2} d={box(214, y, 154, 68, 22)}>
            <Etch d={words(280, y + 26, [64, 40])} />
          </Clay>
          <Glass i={i + 3} d={ring(247, y + 34, 18)} />
        </g>
      ))}
    </From>,
    // Screens, a flow and services: three sheets of one project.
    <From x={58}>
      {[190, 126, 62].map((y, i) => {
        const at = sheet(y);
        const flat = (u: number, v: number, w: number, h: number) => poly(at(u, v), at(u + w, v), at(u + w, v + h), at(u, v + h));
        return (
          <g key={y}>
            <Clay i={i * 2} d={flat(-60, -60, 120, 120)} />
            {i === 2 && (
              <>
                <Glass i={6} soft={5} d={flat(-46, -46, 92, 20)} />
                <Dip d={flat(-48, -14, 44, 62)} />
                <Dip d={flat(8, -14, 40, 62)} />
              </>
            )}
            {i === 1 && (
              <>
                <Etch d={`M${at(-36, 36)}L${at(36, 36)}L${at(36, -36)}`} />
                <Glass i={4} soft={5} d={`${flat(-50, 24, 26, 26)}${flat(24, 24, 26, 26)}${flat(24, -50, 26, 26)}`} />
              </>
            )}
            {i === 0 && <Glass i={2} soft={5} d={[-48, -12, 24].map((u) => flat(u, 26, 24, 24)).join("")} />}
          </g>
        );
      })}
    </From>,
  ],
  OpenHub: [
    // A codebase, and one file of it in plain words.
    <From x={24}>
      {[0, 26, 26, 0].map((x, i) => {
        const y = 26 + i * 55;
        const row = box(24 + x, y, 140, 44, 16);
        const page = box(36 + x, y + 11, 19, 22, 6);
        return i === 2 ? (
          <Glass key={y} i={i} d={row}>
            <path d={page} className="po-fill" />
            <Cut d={`M${72 + x} ${y + 22}h70`} />
          </Glass>
        ) : (
          <Clay key={y} i={i} d={row}>
            <Dip d={page} />
            <Etch d={`M${72 + x} ${y + 22}h${[60, 48, 0, 68][i]}`} />
          </Clay>
        );
      })}
      <Clay i={4} d="M240 34H350a28 28 0 0 1 28 28V172a28 28 0 0 1-28 28H240a28 28 0 0 1-28-28V174L190 158 212 142V62a28 28 0 0 1 28-28Z">
        <Etch line={9} d="M238 68h52" />
        <Etch d={words(238, 98, [112, 90, 112, 62], 24)} />
      </Clay>
      <Glass i={6} pale d={box(229, 110, 114, 24, 12)} />
    </From>,
    // The seat by the window, and everything already on the disk.
    <From x={56}>
      <Clay d={box(56, 10, 146, 244, 70)} />
      <Glass i={1} d={box(76, 30, 106, 204, 50)}>
        <path d="M96 104a13 13 0 0 1 4-25 20 20 0 0 1 38-3 15 15 0 0 1 11 28Z" className="po-fill" />
      </Glass>
      <Clay i={2} over d="M78 188 182 138V172L84 210C80 204 78 196 78 188Z" />
      <Clay i={3} d={box(222, 62, 138, 174, 30)} />
      <Dip d={ring(291, 134, 55)} />
      <Clay i={4} d={ring(291, 134, 48)} />
      <Glass i={5} d={ring(291, 134, 18)} />
      <Clay i={6} line={11} d="M246 214 270 158" />
      <Etch d="M300 212h34" />
    </From>,
    // A change, line by line, and the risk in it.
    <From x={46}>
      <Clay line={11} d="M62 42V222M62 92C62 130 98 118 98 160V166" />
      <Clay i={1} d={`${ring(62, 42, 16)}${ring(62, 222, 16)}`} />
      <Glass i={2} d={ring(98, 172, 18)} />
      <Clay i={1} d={box(132, 16, 202, 232, 34)}>
        <Etch line={9} d="M160 50h76" />
      </Clay>
      <Glass i={3} pale d={`${box(148, 72, 170, 26, 13)}${box(148, 104, 170, 26, 13)}${box(148, 200, 170, 26, 13)}`} />
      <Etch d="M186 85h100M186 117h74M186 149h84M186 181h112M186 213h90" />
      <path d="M160 85h12M166 79v12M160 117h12M166 111v12M160 149h12M160 213h12M166 207v12" className="po-ink" strokeWidth={4.5} />
      <Sign i={5} x={334} y={150} r={38} kind="bang" />
    </From>,
  ],
};
