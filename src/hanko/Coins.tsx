import type { CSSProperties } from 'react';

/** What twelve months cost at the same shop. A coin is ¥1,000, as at the end of Kakei's site. */
const MONTHS = [8, 7, 9, 8, 10, 9, 11, 10, 9, 8, 10, 10];
/** The last month ends two coins lower than the one before it: 20% less. */
const SAVED = 2;
const WIDE = 17, HIGH = 9.5, FLOOR = 122;

const COINS = MONTHS.flatMap((count, month) => Array.from({ length: count }, (_, row) => ({
  x: 9 + month * WIDE,
  y: FLOOR - row * HIGH,
  kind: month < 10 ? 'past' : month === 10 ? 'before' : row < count - SAVED ? 'now' : 'saved',
  style: { '--i': month * 5 + row } as CSSProperties
})));

/** The months of Kakei. When the thread is tied the coins fall into their columns, the last
 *  column gives two of them back and turns green, and then the sentence of the app is lit. */
export default function Coins() {
  return (
    <svg className="pitch__coins" viewBox="0 0 206 130">
      {COINS.map(({ x, y, kind, style }, i) => (
        <g key={i} className={`coin coin--${kind}`} style={style}>
          <path d={`M${x - 7.5} ${y - 2.5}v4a7.5 3.6 0 0 0 15 0v-4z`} />
          <ellipse cx={x} cy={y - 2.5} rx="7.5" ry="3.6" />
        </g>
      ))}
    </svg>
  );
}
