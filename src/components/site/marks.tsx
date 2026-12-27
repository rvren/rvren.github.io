import type { ReactNode } from "react";

/**
 * The apps' marks in one ink, on a 100 by 100 square. Each is the geometry of the
 * app's own icon file, set to the same visual size as the others. An app without a
 * mark here shows its icon file in the glass instead, so a mark is a refinement and
 * not a requirement.
 */
export const marks: Record<string, ReactNode> = {
  Apogee: (
    <g transform="translate(50 50) scale(3.3) translate(-12.7 -12)">
      <path d="M4.5 19.5C7 10 12 6 19 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" fill="none" />
      <circle cx="19" cy="6" r="2.6" fill="currentColor" />
    </g>
  ),
  Kinetiq: (
    <g transform="translate(-1 0) scale(.1953)">
      <g fill="none" stroke="currentColor" strokeWidth="50" strokeLinecap="round" strokeLinejoin="round">
        <path d="M176 136v240M344 136 242 246M262 266l84 110" />
      </g>
      <circle cx="242" cy="256" r="26" fill="currentColor" />
    </g>
  ),
  Windtunnel: (
    <g
      transform="translate(50 50) scale(1.02) translate(-32 -32)"
      fill="none"
      stroke="currentColor"
      strokeWidth="7.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 25H9C17 25 18 13 28 13S39 25 47 25H58" />
      <path d="M6 39H9C17 39 18 51 28 51S39 39 47 39H58" />
    </g>
  ),
  plinth: (
    <g transform="scale(1.5625) translate(12 12) scale(1.25)" fill="currentColor">
      <rect x="14" y="4.5" width="12" height="5" rx="2.5" />
      <rect x="6" y="11" width="16" height="5" rx="2.5" fillOpacity=".8" />
      <rect x="10" y="17.5" width="15" height="5" rx="2.5" fillOpacity=".6" />
      <rect x="2" y="24" width="28" height="5" rx="2.5" />
    </g>
  ),
  Sightglass: (
    <g transform="translate(50 50) scale(.092) translate(-512 -512)">
      <path d="M264 628a272 272 0 0 0 496 0Z" fill="currentColor" />
      <circle cx="512" cy="512" r="272" fill="none" stroke="currentColor" strokeWidth="66" />
    </g>
  ),
  BuildBoard: (
    <g transform="scale(.09766)" fill="currentColor">
      <rect x="224" y="224" width="256" height="256" rx="64" />
      <rect x="544" y="224" width="256" height="256" rx="64" opacity=".55" />
      <rect x="224" y="544" width="576" height="256" rx="64" opacity=".82" />
    </g>
  ),
  OpenHub: (
    <g
      transform="translate(50 50) scale(.087) translate(-512 -500)"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      <circle cx="512" cy="500" r="300" strokeWidth="66" strokeDasharray="1414 471" strokeDashoffset="245" />
      <circle cx="512" cy="500" r="165" strokeWidth="56" strokeDasharray="545 491" strokeDashoffset="-109" />
      <circle cx="512" cy="500" r="58" fill="currentColor" stroke="none" />
    </g>
  ),
};
