import type { CSSProperties } from 'react';

/** The example voice of Vokalit, measured: eleven moments, each from low to high frequency,
 *  the height is the level. Made from its soz.wav; no height is invented. */
const HEIGHTS = [
  [19, 53, 60, 31, 56, 43, 56, 54, 51, 36, 27, 32, 33, 19, 14, 13, 20, 11, 2, 7, 5, 0, 4, 2, 5, 8, 6, 16],
  [43, 57, 52, 56, 51, 44, 28, 17, 10, 10, 12, 26, 27, 16, 8, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 15],
  [12, 21, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [18, 46, 62, 40, 58, 49, 37, 14, 21, 12, 13, 9, 11, 20, 29, 18, 23, 13, 0, 7, 5, 0, 2, 1, 2, 10, 13, 22],
  [18, 48, 62, 45, 61, 45, 47, 40, 36, 35, 22, 14, 11, 19, 12, 19, 25, 20, 24, 10, 10, 7, 11, 19, 24, 16, 10, 23],
  [39, 56, 51, 58, 54, 51, 33, 22, 18, 17, 22, 21, 15, 16, 26, 21, 17, 9, 0, 9, 1, 0, 8, 0, 0, 5, 5, 21],
  [43, 56, 51, 48, 51, 35, 19, 13, 13, 17, 15, 14, 9, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [15, 46, 58, 36, 53, 45, 48, 28, 33, 17, 16, 16, 13, 13, 21, 14, 12, 17, 26, 6, 1, 0, 2, 0, 3, 0, 0, 0],
  [19, 50, 61, 34, 59, 43, 54, 36, 47, 29, 24, 29, 27, 17, 27, 28, 24, 11, 2, 12, 4, 0, 0, 0, 0, 0, 0, 0],
  [38, 56, 58, 51, 55, 48, 51, 49, 42, 37, 33, 31, 23, 6, 11, 25, 16, 10, 6, 14, 5, 0, 0, 0, 0, 0, 0, 0],
  [42, 50, 43, 39, 34, 35, 42, 38, 28, 14, 13, 20, 23, 15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
];

const STEP = 4, BASE = 7, WIDTH = (HEIGHTS[0].length - 1) * STEP;
const shape = (row: number[]) => `M0 0${row.map((h, i) => `L${i * STEP} ${-h}`).join('')}L${WIDTH} 0Z`;

/** The slices stand up one after the other when the thread is tied. The last moment is the farthest, so it is drawn first. */
export default function Slices() {
  return (
    <svg className="pitch__slices" viewBox="0 0 204 190">
      <defs>
        <linearGradient id="slice" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="-62">
          <stop offset="0" stopColor="#1f3fa0" /><stop offset=".3" stopColor="#1f8fd0" /><stop offset=".55" stopColor="#2bb39a" /><stop offset=".8" stopColor="#f6a930" /><stop offset="1" stopColor="#f0702a" />
        </linearGradient>
      </defs>
      {HEIGHTS.map((row, i) => (
        <g key={i} transform={`matrix(.866 .5 0 1 ${6 + i * 9} ${124 - i * 5.2})`} style={{ '--i': i } as CSSProperties}>
          <path d={`M0 0H${WIDTH}V${BASE}H0Z`} fill="#1b2f80" />
          <g className="slice"><path d={shape(row)} fill="#14225c" transform="translate(4 -4.400)" /><path d={shape(row)} fill="url(#slice)" /></g>
        </g>
      )).reverse()}
    </svg>
  );
}
