import { createPleaseTouch } from '@tachyscope/please-touch';
import { createSequins, fitText, type SequinsHandle } from '@tachyscope/sequins';
import { createZip, type ZipHandle } from '@tachyscope/zip';
import { createSnap } from '@tachyscope/snap';

const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q)!;
let kit: { sequins: SequinsHandle; zip: ZipHandle } | null = null;

// The samples underneath are only built once the zip starts to open.
function build(): void {
  if (kit) return;
  const word = (t: string) => fitText(t || ' ', '1em Shrikhand', (w, h) => ({ x: w * 0.09, y: h * 0.2, w: w * 0.82, h: h * 0.6, align: 'center' }));
  const field = $<HTMLInputElement>('#word'), range = $<HTMLInputElement>('#open');
  const small = $('#k-sequins .cloth').clientWidth < 320;
  const sequins = createSequins($('#k-sequins .cloth'), { face: '#0b6b62', back: '#ffb38a', size: small ? 4.2 : 8.5, folds: small ? 4 : 8, brush: small ? 18 : 34, artwork: word(field.value) });
  const zip = createZip($('#k-zip .cloth'), { cloth: '#25408f', tape: '#1a2c66', metal: '#dfe3ea', pull: 'HI', scale: small ? 0 : 0.85, rest: 0.2 });
  let typing = 0;
  const plain = $('#k-sequins .cloth span');
  field.addEventListener('input', () => { plain.textContent = field.value; clearTimeout(typing); typing = window.setTimeout(() => sequins.write(word(field.value)), 160); });
  const drive = () => zip.set(+range.value);
  range.addEventListener('input', drive);
  void zip.stage.ready.then(drive);
  createSnap($('.strap'), { strap: '#a3182a', stitch: '#ffd9c2', toggle: true });
  createSnap($('.strap.two'), { strap: '#2b2625', stitch: '#d9a441', metal: '#dfe3ea' });
  createSnap($('.strap.three'), { strap: '#f4e2c8', stitch: '#25408f', metal: '#c98a6a' });
  kit = { sequins, zip };
}

const mount = () => createPleaseTouch($('#hero'), {
  onProgress(p) { if (p > 0.04) build(); },
  onMode(m) { if (m !== 'live') build(); },
});
const hero = mount();
Object.assign(window, { hero, mount, kit: () => kit }); // handles for the measuring tools
