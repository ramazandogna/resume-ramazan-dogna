/** The version that the page offers. This is the only place to change for a new one; the
 *  build takes the file from boncuk/public and stops when it is not there. */
export const VERSION = '0.1.0';
/** What people read: `v0.1`. The last number shows only when it is not zero. */
export const NAME = `v${VERSION.replace(/\.0$/, '')}`;
export const DATE = '2026-12-26';
export const FILE = `Boncuk_${VERSION}_universal.dmg`;
/** Of the app on the disk and of the file above, as `scripts/release.sh` made them. */
export const SIZE = '24 MB', DOWNLOAD = '11 MB';
