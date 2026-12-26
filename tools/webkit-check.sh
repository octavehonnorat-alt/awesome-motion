#!/bin/sh
# sh tools/webkit-check.sh [base]   (the ten named below draw late or only when used)  Every element in the WebKit of this Mac, in four windows at once: errors, traces left, empty canvases.
base=${1:-http://localhost:5201}; dir=$(mktemp -d); swiftc -O tools/webkit.swift -o "$dir/webkit" || exit 1
for part in 0 1 2 3; do "$dir/webkit" "$base/bench/check.html" 700 480 "$dir/$part.png" 2 "
  const bad = [], wait = (t) => new Promise((r) => setTimeout(r, t)), gone = (s) => s.replace(/ style=\"\"/g, '').replace(/\\d/g, ''); let n = 0;
  for (const [i, m] of registry.entries()) { if (i % 4 !== $part) continue; try {
    const mod = await load[m.id](), el = put(m), was = el.outerHTML, h = mod.default(el); await wait(170);
    const all = [...el.querySelectorAll('canvas')], ink = all.some((c) => { if (!c.width || !c.height) return false; const g = document.createElement('canvas'); g.width = g.height = 48; const x = g.getContext('2d'); x.drawImage(c, 0, 0, 48, 48); return x.getImageData(0, 0, 48, 48).data.some((v) => v); });
    el.dispatchEvent(new PointerEvent('pointerenter', { clientX: 200, clientY: 200 })); if (el.matches('button')) el.click(); await wait(90);
    if (all.length && !ink && !['shutter', 'party-popper', 'lift', 'chalk', 'light-painting', 'toothpaste', 'piano-keys', 'sticking-plaster', 'rosette', 'skywriting'].includes(m.id)) bad.push(m.id + ' (' + m.kind + ') empty at rest'); h.dispose(); n++; if (gone(el.outerHTML) !== gone(was)) bad.push(m.id + ' left traces');
  } catch (e) { bad.push(m.id + ' ' + e.message); } }
  return n + ' elements, ' + document.visibilityState + ', problems: ' + (bad.join('; ') || 'none');" & done; wait; rm -r "$dir"
