/** The version that the page offers. This is the only place to change for a new one; the
 *  build takes the file from boncuk/public and stops when it is not there. */
export const VERSION = '0.2.0';
/** What people read: `v0.2`. The last number shows only when it is not zero. */
export const NAME = `v${VERSION.replace(/\.0$/, '')}`;
export const DATE = '2026-12-27';
export type System = 'mac' | 'win';
/** What is offered for each system, and how large it is. While the size is `null` the file
 *  is not offered: the page says "coming soon", and search engines hear nothing of it. */
export const FILES: Record<System, { file: string; size: string | null }> = {
  mac: { file: `Boncuk_${VERSION}_universal.dmg`, size: '11 MB' },
  win: { file: `Boncuk_${VERSION}_x64-setup.exe`, size: null },
};
export const READY = (Object.keys(FILES) as System[]).filter(os => FILES[os].size);
/** Of the Mac app on the disk, as `scripts/release.sh` made it. */
export const SIZE = '24 MB';
