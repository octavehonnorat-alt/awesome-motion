#!/bin/sh
# sh tools/media.sh [only]   Films the pictures of the README into docs/media: the wheel, the star and one short film per family, and the still picture for shared links. Dev server on port 5201.
set -e; out=docs/media; tmp=$(mktemp -d); mkdir -p $out
pack(){ # name, frames, milliseconds, quality
  img2webp -loop 0 -lossy -q "$4" -m 4 -d "$3" "$2"/*.png -o "$out/$1.webp" >/dev/null; rm -r "$2"; }
family(){ node tools/reel.mjs "page=family.html?kind=$1" w=480 h=340 dpr=1.25 fps=16 parts=1 out="$tmp/$1" >/dev/null && pack "$1" "$tmp/$1" 62 "$([ "$1" = surface ] && echo 36 || echo 54)"; }
if [ -z "$1" ] || [ "$1" = star ]; then (node tools/reel.mjs page=star.html w=960 h=300 fps=20 parts=1 out="$tmp/star" >/dev/null && pack star "$tmp/star" 50 56) & fi
if [ -z "$1" ] || [ "$1" = reel ]; then (node tools/reel.mjs fps=14 dpr=0.75 parts=2 out="$tmp/reel" >/dev/null && pack reel "$tmp/reel" 71 52) & fi
if [ -z "$1" ] || [ "$1" = social ]; then (node tools/reel.mjs page=social.html w=1280 h=640 dpr=2 parts=1 from=1.92 to=1.96 out="$tmp/social" >/dev/null && ffmpeg -v error -y -i "$tmp/social/0000.png" -vf scale=1280:640:flags=lanczos "$out/social.png") & fi
wait; if [ -z "$1" ] || [ "$1" = families ]; then for set in "button loader type object" "surface toggle slider card" "cursor reveal number feedback" "field menu"; do for k in $set; do family "$k" & done; wait; done; fi
ls -l $out | awk 'NR>1{s+=$5; printf "%s %.2f MB\n", $9, $5/1e6} END{printf "%.1f MB in all\n", s/1e6}'; rm -rf "$tmp"
