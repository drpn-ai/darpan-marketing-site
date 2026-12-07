#!/bin/sh
# Netlify's build.ignore: exit 0 cancels the build, any other exit builds.
# Skips the build (and its credits) only when the push changed nothing outside docs/ (daily briefs, notes).
#
# Builds whenever there is no earlier commit to compare with. After a failed or canceled build Netlify
# has no cache, sets CACHED_COMMIT_REF to COMMIT_REF, and a plain git diff of a commit with itself is
# empty, so every later push was canceled too (2026-12-05 to 2026-12-07).
[ -n "$CACHED_COMMIT_REF" ] && [ "$CACHED_COMMIT_REF" != "$COMMIT_REF" ] || exit 1
git diff --quiet "$CACHED_COMMIT_REF" "$COMMIT_REF" -- . ':(exclude)docs'
