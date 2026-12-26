import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Words } from './copy';
import { FILM } from './reel';
import Icon from './Icon';

const PLAY = 'M8 5v14l11-7z', PAUSE = 'M8.500 5.500v13M15.500 5.500v13';
const LOUD = 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11', MUTE = 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5';
const FULL = 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', LEAVE = 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5';
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/** Safari on the iPhone shows only the video itself on the whole screen. */
type Phone = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/** The film. Until somebody presses play there is only a picture: no video element, so not
 *  one byte of the film is asked for. Then the browser takes the first file it can play. */
export default function Film({ t }: { t: Words }) {
  const [on, setOn] = useState(false), frame = useRef<HTMLDivElement>(null);
  /** A phone lets a film with sound begin only inside the tap itself, so the video has to
   *  be there before the tap is over. */
  const start = () => {
    flushSync(() => setOn(true));
    frame.current!.querySelector('video')!.play().catch(() => {});
  };
  return (
    <div className="film rv" ref={frame}>
      {on ? <Player t={t} close={() => setOn(false)} /> : (
        <button className="film__start" data-quiet onClick={start}>
          <img src={FILM.poster} width="1600" height="900" alt="" loading="lazy" decoding="async" />
          <span className="film__play"><Icon d={PLAY} /><b>{t.film}</b><time dir="ltr">{clock(Math.round(FILM.seconds))}</time></span>
        </button>)}
    </div>
  );
}

function Player({ t, close }: { t: Words; close: () => void }) {
  const box = useRef<HTMLDivElement>(null), video = useRef<Phone>(null);
  const click = useRef(0), rest = useRef(0);
  const [playing, setPlaying] = useState(false), [muted, setMuted] = useState(false), [full, setFull] = useState(false);
  const [awake, setAwake] = useState(true), [waits, setWaits] = useState(true), [at, setAt] = useState(0);
  const [hop, setHop] = useState({ side: '', n: 0 });

  /** The controls are there while something moves, and go when only the film does. */
  const wake = () => {
    setAwake(true);
    clearTimeout(rest.current);
    rest.current = window.setTimeout(() => setAwake(false), 2400);
  };
  useEffect(() => {
    const changed = () => setFull(document.fullscreenElement === box.current);
    document.addEventListener('fullscreenchange', changed);
    box.current!.focus({ preventScroll: true });
    wake();
    return () => { document.removeEventListener('fullscreenchange', changed); clearTimeout(rest.current); clearTimeout(click.current); };
  }, []);

  const toggle = () => { const v = video.current!; if (v.paused) v.play().catch(() => {}); else v.pause(); wake(); };
  const seek = (to: number) => { const v = video.current!; v.currentTime = Math.max(0, Math.min(FILM.seconds, to)); setAt(v.currentTime); wake(); };
  const jump = (by: number) => { seek(video.current!.currentTime + by); setHop(h => ({ side: by > 0 ? 'on' : 'back', n: h.n + 1 })); };
  const mute = () => { const v = video.current!; v.muted = !v.muted; wake(); };
  const fill = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.fullscreenEnabled) box.current!.requestFullscreen().catch(() => {});
    else video.current!.webkitEnterFullscreen?.();
  };
  /** One click waits a moment, because it may be the first half of a double click. As in
   *  the player of the app: ten seconds at the sides, the whole screen in the middle. */
  const pressed = (e: React.MouseEvent) => {
    clearTimeout(click.current);
    if (e.detail < 2) { click.current = window.setTimeout(toggle, 230); return; }
    if (e.detail % 2) return;
    const r = box.current!.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (x < .33) jump(-10); else if (x > .67) jump(10); else fill();
  };
  const keys = (e: React.KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const onButton = (e.target as Element).matches('button');
    const act = ({ ' ': onButton ? undefined : toggle, k: toggle, ArrowLeft: () => jump(-5), ArrowRight: () => jump(5), j: () => jump(-10), l: () => jump(10), m: mute, f: fill } as Record<string, (() => void) | undefined>)[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (act) { e.preventDefault(); act(); } else wake();
  };

  const names = t.player;
  return (
    <div className={`film__box${awake || !playing ? ' is-awake' : ''}${waits && playing ? ' is-waiting' : ''}`} ref={box} tabIndex={-1} dir="ltr" role="group" aria-label={t.film} onKeyDown={keys} onPointerMove={wake}>
      <video ref={video} playsInline poster={FILM.poster} onClick={pressed}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        onWaiting={() => setWaits(true)} onPlaying={() => setWaits(false)} onSeeked={() => setWaits(false)}
        onTimeUpdate={e => setAt(e.currentTarget.currentTime)} onVolumeChange={e => setMuted(e.currentTarget.muted)}>
        {FILM.files.map(({ src, type, small }, i) => <source key={src} src={src} type={type} media={small ? '(max-width: 900px)' : undefined} onError={i === FILM.files.length - 1 ? close : undefined} />)}
      </video>
      {hop.n > 0 && <span key={hop.n} className={`film__hop film__hop--${hop.side}`} aria-hidden>{hop.side === 'on' ? '+' : '−'}</span>}
      <div className="film__bar">
        <button data-quiet onClick={toggle} aria-label={playing ? names.pause : t.film}><Icon d={playing ? PAUSE : PLAY} /></button>
        <input type="range" min="0" max={FILM.seconds} step="0.1" value={at} style={{ '--at': at / FILM.seconds } as React.CSSProperties}
          aria-label={names.place} aria-valuetext={clock(at)} onChange={e => seek(+e.target.value)} />
        <time>{clock(at)} / {clock(Math.round(FILM.seconds))}</time>
        <button data-quiet onClick={mute} aria-label={muted ? names.unmute : names.mute}><Icon d={muted ? MUTE : LOUD} /></button>
        <button data-quiet onClick={fill} aria-label={full ? names.leave : names.full}><Icon d={full ? LEAVE : FULL} /></button>
      </div>
    </div>
  );
}
