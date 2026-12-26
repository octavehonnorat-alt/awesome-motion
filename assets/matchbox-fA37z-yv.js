var e=`import { color, element, words } from 'tachyscope';

export default element({
  id: 'matchbox', kind: 'button', name: 'Matchbox', line: 'The drawer peeks out under your pointer, then slides open on what you hid inside.', paper: '#9fc4bb',
  sample: '<button type="button">Open me</button>',
  params: { sleeve: color('#c3202f', 'Sleeve'), label: color('#ffe9b8', 'Label'), inside: words('For you', 'Inside', 'Text written in the drawer.') },
  setup(s) {
    const heads = Array.from({ length: 11 }, (_, i) => \`<g transform="translate(\${8 + i * 9.5} \${(i * 7) % 3}) rotate(\${((i * 37) % 5) - 2})"><rect x="-1.7" y="8" width="3.4" height="60" fill="#ecc894"/><rect x=".4" y="8" width="1.3" height="60" fill="#c99b62"/><ellipse cy="7" rx="3.3" ry="5.4" fill="#5b1018"/><ellipse cx="-1" cy="5" rx="1" ry="2" fill="#b5525c"/></g>\`).join('');
    s.css(\`&{color:#5b1018;font-weight:800;line-height:1;padding:0;height:4.6em;min-width:11.5em}
& .sleeve{position:absolute;inset:0;background:var(--sleeve);border-radius:3px;box-shadow:inset 0 1px 0 #ffffff55,inset 0 -.62em 0 #4a2a22,inset 0 -.66em 0 #0003,0 8px 12px -4px #0a2b2855;z-index:-1}
& .sleeve::after{content:"";position:absolute;left:0;right:0;bottom:0;height:.6em;background:radial-gradient(circle,#8d6a5a 22%,#0000 26%) 0 0/4px 4px;border-radius:0 0 3px 3px;opacity:.7}
& .ts-label{position:relative;display:grid;place-content:center;margin:.62em .7em 1.15em;height:2.83em;padding:0 1em;background:var(--label);border-radius:999px;box-shadow:0 0 0 2px var(--sleeve),0 0 0 4px var(--label)}
& .tray{position:absolute;inset:.28em .3em .9em;background:#e7d3b1;border-radius:2px;box-shadow:inset 0 0 0 3px #f7e8cc,inset 0 6px 10px #6d4a2266,0 6px 8px -3px #0a2b2866;z-index:-2;overflow:hidden;transform:translateX(calc(var(--out,0px)*1.0))}
&{transform:translateX(calc(var(--out,0px)*-.5))}& .tray svg{position:absolute;right:48%;top:14%;height:100%}& .tray b{position:absolute;right:.7em;top:0;bottom:0;width:38%;display:grid;place-content:center;text-align:center;font-weight:700;font-size:.92em}\`);
    s.label(); s.art('<span class="sleeve"></span>', true);
    const tray = s.art(\`<span class="tray"><svg viewBox="0 0 110 70">\${heads}</svg><b></b></span>\`, true), out = s.spring(0, 190, 15);
    let open = false;
    tray.querySelector('b')!.textContent = s.p.inside;
    s.press(() => s.to(out, open ? 0.45 : s.down ? 0.06 : s.over ? 0.17 : 0));
    s.on('click', () => { open = !open; s.to(out, open ? 0.45 : 0.1, open ? 2 : 0); });
    s.loop(() => { s.el.style.setProperty('--out', \`\${(out.x * s.w).toFixed(1)}px\`); tray.querySelector('b')!.textContent = s.p.inside; });
  },
});
`;export{e as default};