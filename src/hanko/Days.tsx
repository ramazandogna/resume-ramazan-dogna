import type { CSSProperties } from 'react';

/** Seven weeks of seven days. The marked ones are 日, "day", the sign of Hibi. */
const WEEKS = ['.......', '.#####.', '.#...#.', '.#####.', '.#...#.', '.#####.', '.......'];

/** The days of Hibi. They fill one after the other when the thread is tied, up one week and
 *  down the next as on its site, in the colours of build, quit and rate. Then 日 is left lit. */
const DAYS = WEEKS.flatMap((week, y) => [...week].map((day, x) => ({
  sign: day === '#',
  style: { '--i': x * 7 + (x % 2 ? 6 - y : y), '--day': `var(--day-${(x * 2 + y * 4 + ((x * y) >> 1)) % 3})` } as CSSProperties
})));

export default function Days() {
  return <span className="pitch__days">{DAYS.map(({ sign, style }, i) => <i key={i} className={sign ? 'is-sign' : undefined} style={style} />)}</span>;
}
