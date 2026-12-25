#!/bin/sh
# sh tools/publish.sh   Puts dist/site on the gh-pages branch, as one commit without history. The source and your working copy are not touched.
set -e
[ -f dist/site/index.html ] || { echo "Build first: node tools/site.mjs"; exit 1; }
top=$(git rev-parse --show-toplevel); url=$(git -C "$top" remote get-url origin); dir=$(mktemp -d); cp -R "$top/dist/site/." "$dir"; cd "$dir"
git init -q -b gh-pages; git config user.name "$(git -C "$top" config user.name)"; git config user.email "$(gh api user -q '"\(.id)+\(.login)@users.noreply.github.com"')" # the public address GitHub gives everyone, not yours
git add -A; git commit -q -m "Publish the library site" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
git push -q --force "$url" gh-pages; cd "$top"; rm -rf "$dir"; echo "Pushed to gh-pages"
