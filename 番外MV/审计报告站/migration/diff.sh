#!/usr/bin/env bash
# Build the user's patch from just the reviewed files, never the viewer sources.
set -euo pipefail
cd "$(dirname "$0")/.."
root="${AUDIT_TMP:-/tmp/aiyun-pinned}"
out="$PWD/public/downloads/latest-aiyunying-astra-6.3.patch"
(
  export GIT_DIR="$root/aiyun-src/.git" GIT_WORK_TREE="$PWD/migration/changes" GIT_INDEX_FILE="$root/patch-index"
  cd "$GIT_WORK_TREE"
  g() { git -c core.sparseCheckout=false -c core.quotePath=false -c core.whitespace=cr-at-eol -c core.hooksPath=/dev/null "$@"; }
  g read-tree HEAD
  find . -type f -print0 | g --literal-pathspecs add -f --pathspec-from-file=- --pathspec-file-nul
  g diff --cached --check
  g diff --cached --binary --full-index > "$out"
  g diff --cached --numstat > "$root/aiyun-numstat.txt"
  g diff --cached --shortstat
)
sha256sum "$out"
