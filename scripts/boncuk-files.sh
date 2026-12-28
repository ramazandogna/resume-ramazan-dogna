#!/bin/sh
# Puts the files of the offered Boncuk version into boncuk/public, from its release on GitHub.
set -eu
cd "$(dirname "$0")/.."
version=$(sed -n "s/^export const VERSION = '\(.*\)';$/\1/p" src/hanko/boncuk/release.ts)
[ -n "$version" ] || { echo "No version in src/hanko/boncuk/release.ts" >&2; exit 1; }
release="https://github.com/ramazandogna/boncuk/releases/download/v$version"
to=boncuk/public
gh release download "v$version" -R ramazandogna/boncuk -D "$to" --clobber
for file in "Boncuk_${version}_universal.dmg" "Boncuk_${version}_universal.app.tar.gz" "Boncuk_${version}_x64-setup.exe" latest.json; do
  [ -s "$to/$file" ] || { echo "The release v$version has no $file" >&2; exit 1; }
done
# Copies of Boncuk that cannot reach GitHub update from the site, so its list names the site.
sed "s#$release/#https://boncuk.ramazandogna.com/#g" "$to/latest.json" > "$to/latest.json.new"
mv "$to/latest.json.new" "$to/latest.json"
grep -q "\"version\": \"$version\"" "$to/latest.json" || { echo "latest.json is not for $version" >&2; exit 1; }
if grep -q github.com "$to/latest.json"; then echo "latest.json still names GitHub" >&2; exit 1; fi
