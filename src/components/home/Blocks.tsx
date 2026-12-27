import type { CSSProperties } from "react";
import { hueOf } from "@/components/site/AppIcon";
import { apps } from "@/data/catalogue";

/** Where each block is in the wall (three by three, from the bottom up) and in the arrow (five by five). */
const blocks = [
  { wall: [0, 2], arrow: [1, 2] },
  { wall: [1, 2], arrow: [2, 4] },
  { wall: [2, 2], arrow: [3, 3] },
  { wall: [0, 1], arrow: [2, 2] },
  { wall: [1, 1], arrow: [3, 2] },
  { wall: [2, 1], arrow: [4, 2] },
  { wall: [0, 0], arrow: [0, 2] },
  { wall: [1, 0], arrow: [2, 0] },
  { wall: [2, 0], arrow: [3, 1] },
];

/** A wall with a block for each app, and room for the next. Pointed at, it is rebuilt as an arrow. */
export function Blocks() {
  return (
    <span aria-hidden className="blocks">
      {blocks.map(({ wall, arrow }, i) => (
        <i
          key={i}
          data-next={apps[i] ? undefined : ""}
          style={
            {
              ...(apps[i] && hueOf(apps[i])),
              "--i": i,
              "--wx": wall[0],
              "--wy": wall[1],
              "--ax": arrow[0],
              "--ay": arrow[1],
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}
