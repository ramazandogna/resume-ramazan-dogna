/** The version that the page offers. This is the only place to change for a new one; the
 *  build takes the file from boncuk/public and stops when it is not there. */
export const VERSION = '0.4.1';
/** What people read: `v0.2`. The last number shows only when it is not zero. */
export const NAME = `v${VERSION.replace(/\.0$/, '')}`;
export const DATE = '2026-12-28';
export type System = 'mac' | 'win';
/** What is offered for each system, and how large it is. */
export const FILES: Record<System, { file: string; size: string }> = {
  mac: { file: `Boncuk_${VERSION}_universal.dmg`, size: '11 MB' },
  win: { file: `Boncuk_${VERSION}_x64-setup.exe`, size: '4 MB' },
};
/** Of the Mac app on the disk, as `scripts/release.sh` made it. */
export const SIZE = '24 MB';
