#!/bin/sh
# Starts the deploy of one site on GitHub and waits for it: deploy.sh cv|boncuk|vokalit [--dry-run]
# GitHub builds what is on its main branch, so work that is not there yet stops it here.
set -eu
site="${1:-}" dry=false
case "${2:-}" in '') ;; --dry-run) dry=true ;; *) echo "Only --dry-run is known, not $2" >&2; exit 1 ;; esac
cd "$(dirname "$0")/.."
case "$site" in
  cv|boncuk) repo=ramazandogna/resume-ramazan-dogna ;;
  vokalit) repo=ramazandogna/vokalit; cd ../vokalit ;;
  *) echo "deploy.sh cv|boncuk|vokalit [--dry-run]" >&2; exit 1 ;;
esac
if [ -n "$(git status --porcelain)" ]; then
  git status --short >&2
  echo "Commit or remove these in $(pwd) first." >&2; exit 1
fi
if [ "$(git rev-parse HEAD)" != "$(git ls-remote origin refs/heads/main | cut -f1)" ]; then
  echo "$(pwd) is not the same as main on GitHub. Push or pull first." >&2; exit 1
fi
if ! gh secret list -R "$repo" | grep -q '^FTP_PASSWORD'; then
  echo "$repo has no FTP_SERVER, FTP_USERNAME and FTP_PASSWORD secrets yet." >&2; exit 1
fi
if [ "$site" = vokalit ]; then set --; else set -- -f "site=$site"; fi
url=$(gh workflow run deploy.yml -R "$repo" --ref main "$@" -f "dry_run=$dry" | grep -oE 'https://[^ ]+/runs/[0-9]+')
echo "$url"
gh run watch "${url##*/}" -R "$repo" --exit-status --compact
