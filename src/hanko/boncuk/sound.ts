/** The sounds of the app, played where the app plays them. */
const FILES = import.meta.glob<string>('../../assets/boncuk/sounds/*.wav', { eager: true, query: '?url', import: 'default' });
/** As loud as the app is with its usual setting. */
const LEVEL = .55;

export type Name = 'ac' | 'kapa' | 'tik' | 'sec' | 'carp';

export const isLoud = () => localStorage.getItem('boncuk-sound') !== 'off';
export const setLoud = (on: boolean) => localStorage.setItem('boncuk-sound', on ? 'on' : 'off');

export function play(name: Name, volume = 1) {
  if (!isLoud()) return;
  const audio = new Audio(FILES[`../../assets/boncuk/sounds/${name}.wav`]);
  audio.volume = Math.min(1, volume * LEVEL);
  // A browser stays silent until the first click, and says so with an error.
  audio.play().catch(() => {});
}

/** One listener for the whole page. The bead speaks for itself. */
export function listen() {
  const heard = (event: MouseEvent) => {
    const on = (event.target as Element).closest?.('button, a, summary');
    if (!on || on.matches('[data-quiet]')) return;
    if (on.matches('summary')) play(on.parentElement!.hasAttribute('open') ? 'kapa' : 'ac');
    else if (on.matches('.lang button, .mode')) play('sec');
    else if (on.matches('[download]')) play('ac');
    else play('tik');
  };
  addEventListener('click', heard, true);
  return () => removeEventListener('click', heard, true);
}
