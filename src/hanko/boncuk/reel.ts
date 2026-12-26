import poster from '../../assets/boncuk/film/poster.webp';
import av1 from '../../assets/boncuk/film/boncuk-intro-av1-1080.mp4';
import av1Small from '../../assets/boncuk/film/boncuk-intro-av1-720.mp4';
import h264 from '../../assets/boncuk/film/boncuk-intro-h264-1080.mp4';
import h264Small from '../../assets/boncuk/film/boncuk-intro-h264-720.mp4';

/** The film about Boncuk, in English. A browser takes the first file that fits: AV1 where
 *  it can be played, for it is little more than half the size, and a smaller one on phones. */
export const FILM = {
  poster,
  seconds: 75.6,
  day: '2026-12-27',
  /** Every browser and every search engine can play this one. */
  main: h264,
  files: [
    { src: av1Small, type: 'video/mp4; codecs="av01.0.08M.10, mp4a.40.2"', small: true },
    { src: h264Small, type: 'video/mp4; codecs="avc1.640020, mp4a.40.2"', small: true },
    { src: av1, type: 'video/mp4; codecs="av01.0.09M.10, mp4a.40.2"', small: false },
    { src: h264, type: 'video/mp4; codecs="avc1.64002a, mp4a.40.2"', small: false },
  ],
};
