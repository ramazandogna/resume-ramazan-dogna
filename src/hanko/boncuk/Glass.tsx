import type { Ref } from 'react';

/** The glass of the bead, drawn in the box 4 -8 92 106. Its eye can be moved and can be happy. */
export default function Glass({ eye }: { eye: Ref<SVGGElement> }) {
  return (
    <>
      <defs>
        <radialGradient id="bg" cx=".36" cy=".27" r=".86"><stop stopColor="#4a78f5" /><stop offset=".42" stopColor="#1238b8" /><stop offset="1" stopColor="#071c70" /></radialGradient>
        <radialGradient id="bw" cx=".4" cy=".3" r=".9"><stop offset=".5" stopColor="#fff" /><stop offset="1" stopColor="#cfdcf2" /></radialGradient>
      </defs>
      <path d="M49 8C71 6 92 24 93.500 50C95 76 76 95.500 51 96C25 96.500 6 78 6.500 53C7 28 26 10 49 8z" fill="url(#bg)" />
      <path d="M12 62C16 82 32 92.500 51 92.500C70 92 85 80 89.500 62C82 78 68 86 51 86.500C33 87 19 78 12 62z" fill="#5f90ff" opacity=".5" />
      <ellipse cx="49.500" cy="19" rx="6" ry="4.700" fill="#030b35" />
      <path d="M53 33C68 32.500 78 43 77.500 57C77 71 66 80.500 52 80C38 79.500 28 70 28.500 56C29 43 39 33.500 53 33z" fill="url(#bw)" />
      <g ref={eye} className="hang__eye">
        <g className="hang__calm">
          <path d="M54 42C63.500 42 69.500 49 69 57.500C68.500 66 62 72 53.500 71.500C45 71 39 65 39.500 56.500C40 48 46 42 54 42z" fill="#4aa9e4" />
          <path d="M54.500 49.500C59.500 49.500 62.500 53 62.200 57.500C62 62 58.500 65 54 64.800C49.500 64.500 46.500 61 46.800 56.800C47 52.500 50 49.500 54.500 49.500z" fill="#070a14" />
        </g>
        <g className="hang__happy">
          <circle cx="54.200" cy="57" r="21" fill="#58b8f0" /><circle cx="54.200" cy="57.500" r="14.500" fill="#070a14" />
          <circle cx="60" cy="51" r="5.200" fill="#fff" /><circle cx="48.500" cy="63.500" r="2.600" fill="#fff" opacity=".9" /><circle cx="59.500" cy="65" r="1.300" fill="#fff" opacity=".75" />
        </g>
      </g>
      <path d="M17 45C19 31 27 22 37 18" fill="none" stroke="#fff" strokeWidth="4.500" strokeLinecap="round" opacity=".82" />
      <circle cx="15.800" cy="54" r="2.200" fill="#fff" opacity=".7" />
      <path d="M50 1Q41 8 46.500 19M50 1Q58 8 52.500 19" fill="none" stroke="#8e1c13" strokeWidth="7" strokeLinecap="round" />
      <path d="M50 1Q41 8 46.500 19M50 1Q58 8 52.500 19" fill="none" stroke="#d8432f" strokeWidth="4" strokeDasharray="3.500 2" />
      <ellipse cx="50" cy="0" rx="7.500" ry="6" fill="#c8342a" />
    </>
  );
}
