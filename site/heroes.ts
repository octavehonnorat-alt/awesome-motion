import { load, registry } from '@tachyscope/elements/registry';
import heroCSS from './heroes.css?inline';
import studioCSS from './editions.css?inline';
import { editions, type Edition } from './editions';
import { artwork } from './artwork';

export interface Hero {
  id: string;
  name: string;
  category: string;
  title: string;
  intro: string;
  action: string;
  detail: string;
  art: string;
  button: string;
  satellite?: string;
  edition?: Edition;
  palette: [string, string, string];
  layout: 'split' | 'stage' | 'cover' | 'reverse' | 'ticket';
}

export const heroes: Hero[] = [
  ...editions,
  {
    id: 'sunroom', name: 'Sunroom', category: 'Creative studio', layout: 'split',
    title: 'Good things grow here.', intro: 'A small design studio building big identities for independent brands.',
    action: 'Our work', detail: 'Our latest work pairs hand-painted packaging with a new shop for Grove Coffee.',
    art: 'daisy-toy', satellite: 'butterfly-toy', button: 'daisy-badge', palette: ['#ffda53','#21162c','#ff9761'],
  },
  {
    id: 'orbit', name: 'Orbit', category: 'Science festival', layout: 'stage',
    title: 'Out of this world', intro: 'Two nights of stargazing, telescope workshops and talks under the desert sky.',
    action: 'Programme', detail: 'Friday at 8 pm · Moon walk. Saturday at 10 pm · Deep sky observation.',
    art: 'saturn-toy', satellite: 'rocket-toy', button: 'ticket', palette: ['#16183e','#fffdea','#786bff'],
  },
  {
    id: 'side-b', name: 'Side B', category: 'Record shop', layout: 'reverse',
    title: 'On repeat.', intro: 'Rare pressings and new discoveries, hand-picked in our Lisbon record shop.',
    action: 'Staff picks', detail: 'In the bins this week · Japanese jazz, Brazilian funk and a handful of local 45s.',
    art: 'record-player', button: 'vinyl-badge', palette: ['#ffc4da','#1a1518','#ff582d'],
  },
  {
    id: 'rind', name: 'Rind', category: 'Food & drink', layout: 'cover',
    title: 'Just juicy.', intro: 'Cold-pressed citrus from the hills of Sicily. Nothing added, not even water.',
    action: 'Flavours', detail: 'Choose blood orange, pink grapefruit or our seasonal blend with fresh bergamot.',
    art: 'orange-textile', button: 'orange-badge', palette: ['#fff0a1','#1c4020','#ffffe9'],
  },
  {
    id: 'wake', name: 'Wake', category: 'Sailing club', layout: 'ticket',
    title: 'Find your sea legs.', intro: 'Small-group sailing lessons on the coast of Brittany, from April to September.',
    action: 'First sail', detail: 'Meet at the blue pontoon at 9 am. Bring a windproof jacket. We supply the life vests.',
    art: 'sail-toy', satellite: 'cloud-toy', button: 'sail-badge', palette: ['#f4f6e8','#123076','#9edaff'],
  },
  {
    id: 'outpost', name: 'Outpost', category: 'Travel guide', layout: 'reverse',
    title: 'Higher ground', intro: 'An independent field guide to the quiet trails of the Alps.',
    action: 'Trail notes', detail: 'Route 01 · Lac Blanc via the south ridge. Allow four hours for the round trip.',
    art: 'summit-toy', button: 'summit-badge', palette: ['#143b2f','#f4f5c5','#f8b457'],
  },
  {
    id: 'understory', name: 'Understory', category: 'Plant nursery', layout: 'split',
    title: 'A little more green.', intro: 'Houseplants, clay pots and friendly advice from a neighbourhood greenhouse.',
    action: 'Plant care', detail: 'Start with light. Check the soil with your finger before watering and let excess water drain.',
    art: 'sprout-toy', satellite: 'bloom-toy', button: 'sprout-badge', palette: ['#edecdc','#184d32','#b4cda2'],
  },
  {
    id: 'static', name: 'Static', category: 'Music festival', layout: 'stage',
    title: 'Turn it up', intro: 'Six live acts, two warehouses, one night on the Rotterdam waterfront.',
    action: 'Get times', detail: 'Doors at 19:00 · Live stage until midnight · Listening room until sunrise.',
    art: 'cassette-toy', satellite: 'bolt-toy', button: 'party-popper', palette: ['#e1ff52','#121212','#ff6bc5'],
  },
  {
    id: 'current', name: 'Current', category: 'Aquarium', layout: 'cover',
    title: 'Below the blue', intro: 'A living exhibition of freshwater habitats, from mountain streams to still ponds.',
    action: 'Visit us', detail: 'The river hall is open Tuesday to Sunday from 10 am. Join a guided feed at noon.',
    art: 'koi-textile', button: 'koi-badge', palette: ['#58c8ec','#102a40','#cbf5ff'],
  },
  {
    id: 'second-look', name: 'Second Look', category: 'Art journal', layout: 'ticket',
    title: 'Look again.', intro: 'Essays, sketches and conversations about the objects we overlook.',
    action: 'Issue 04', detail: 'In this issue · The shape of a handle, a history of mirrors and a visit to a sign painter.',
    art: 'eye-toy', button: 'eye-badge', palette: ['#fff9f0','#111111','#ff9fc6'],
  },
  {
    id: 'soft-hours', name: 'Soft Hours', category: 'Weather app', layout: 'stage',
    title: 'Rain or shine.', intro: 'A gentle forecast that finds the perfect moment for a walk.',
    action: 'Forecast', detail: 'Light rain until noon. Try a walk between 2 and 4 pm for dry paths and low wind.',
    art: 'cloud-toy', satellite: 'nova-toy', button: 'cloud-badge', palette: ['#bbdbff','#182e50','#ffedb5'],
  },
  {
    id: 'after-dark', name: 'After Dark', category: 'Film club', layout: 'reverse',
    title: 'Midnight movies', intro: 'Strange shorts and cult cinema on the last Friday of each month.',
    action: 'Showtime', detail: 'Shorts start at 11:30 pm. The feature starts at midnight. Popcorn is on the house.',
    art: 'ghost-toy', button: 'ticket', palette: ['#20182a','#f6e8ff','#b68aff'],
  },
  {
    id: 'facet', name: 'Facet', category: 'Jewellery', layout: 'split',
    title: 'Cut by hand', intro: 'Small editions in coloured glass and recycled silver, made in Antwerp.',
    action: 'Materials', detail: 'Our glass comes from studio offcuts. Each piece is polished and set in sterling silver.',
    art: 'gem-toy', button: 'gem-badge', palette: ['#fde9f1','#461929','#dabefb'],
  },
  {
    id: 'pollen', name: 'Pollen', category: 'Flower market', layout: 'cover',
    title: 'In full bloom', intro: 'Seasonal flowers straight from local growers, every Sunday in the square.',
    action: 'This week', detail: 'Find dahlias and cosmos at the east entrance. Bouquet workshops begin at 11 am.',
    art: 'bloom-textile', button: 'bloom-badge', palette: ['#ffc6d1','#50192c','#fff3ce'],
  },
  {
    id: 'pulse', name: 'Pulse', category: 'Developer tools', layout: 'ticket',
    title: 'Watch every signal.', intro: 'Live health checks for the services your team ships.',
    action: 'See status', detail: 'All systems online · API 42 ms · Search 64 ms · Edge network 18 ms.',
    art: 'radar-toy', button: 'radar-badge', palette: ['#14191c','#c1ffdb','#4db88a'],
  },
];

export const parts = (h: Hero) => [h.art, h.button, ...(h.satellite ? [h.satellite] : [])]
  .map(id => registry.find(m => m.id === id)!);

const finishes = [
  ['Graphite','#424655'],['Silver','#dadce3'],['Copper','#d78046'],['Cobalt','#275cd1'],
];
function options(h: Hero, index: number) {
  if (!h.edition || index === 0) return h.edition?.options ?? {};
  const fill = h.edition.trim;
  const [r,g,b] = fill.slice(1).match(/../g)!.map(x=>parseInt(x,16));
  const text = .299*r+.587*g+.114*b>145 ? '#101217' : '#ffffff';
  return {fill,text,radius:['instrument','poster','window','duo'].includes(h.edition.layout)?6:45};
}
function study(h: Hero, art: string) {
  const d=h.edition!, [paper,ink,trim]=h.palette;
  const visual = h.art==='tilt-frame' ? '<div>'+artwork(h.id)+'</div>' : art;
  const finish = d.model ? `<div class="ed-finishes" role="group" aria-label="Finish">
    ${[['Original',String(parts(h)[0].params.finish.default)],...finishes].map(([label,color],i)=>
      `<button type="button" aria-label="${label}" title="${label}" aria-pressed="${i===0}" data-finish="${color}" style="--finish:${color}"></button>`).join('')}
  </div>` : '';
  return `<section class="motion-hero edition" data-design="${h.id}" data-style="${d.layout}" data-group="${d.group}" style="--paper:${paper};--ink:${ink};--trim:${trim}">
  <div class="ed-inside">
    <div class="ed-brand"><i aria-hidden="true"></i>${h.name}</div>
    <div class="ed-caption">${d.caption}</div>
    <div class="mh-visual">${visual}</div>
    <div class="mh-copy">
      <h1>${h.title}</h1>
      <p>${h.intro}</p>
      <button type="button" aria-expanded="false">${h.action}</button>
      <p hidden>${h.detail}</p>
    </div>
    ${finish}
  </div>
</section>`;
}

// Gallery, large preview and exported HTML use the very same markup.
export function markup(h: Hero) {
  const [paper,ink,accent] = h.palette;
  const [art,, small] = parts(h);
  if(h.edition) return study(h,art.sample);
  return `<section class="motion-hero" data-design="${h.id}" style="--paper:${paper};--ink:${ink};--panel:${accent}">
  <div class="mh-layout mh-${h.layout}">
    <div class="mh-visual">${art.sample}</div>
    ${small ? `<div class="mh-small">${small.sample}</div>` : ''}
    <div class="mh-copy">
      <strong>${h.name}</strong>
      <h1>${h.title}</h1>
      <p>${h.intro}</p>
      <button type="button" aria-expanded="false">${h.action}</button>
      <p hidden>${h.detail}</p>
    </div>
  </div>
</section>`;
}
const selectors = ['.mh-visual > *', '.mh-copy > button', '.mh-small > *'];
export async function showHero(h: Hero, root: HTMLElement, signal: AbortSignal) {
  const modules = await Promise.all(parts(h).map(m => load[m.id]()));
  if (signal.aborted) return;
  const handles = modules.map((m,i) => m.default(root.querySelector(selectors[i])!,options(h,i) as never));
  signal.addEventListener('abort', () => handles.forEach(v => v.dispose()), {once:true});
  for (const swatch of root.querySelectorAll<HTMLButtonElement>('[data-finish]')) {
    swatch.addEventListener('click',()=>{
      handles[0].set({finish:swatch.dataset.finish} as never);
      for(const b of root.querySelectorAll('[data-finish]')) b.setAttribute('aria-pressed',String(b===swatch));
    },{signal});
  }
  const button = root.querySelector<HTMLButtonElement>(selectors[1])!;
  button.addEventListener('click', () => {
    const more = button.nextElementSibling as HTMLElement;
    more.hidden = !more.hidden;
    button.setAttribute('aria-expanded', String(!more.hidden));
  }, {signal});
}

export function heroFile(h: Hero, base: string) {
  const modules = parts(h);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h.name}</title>
<style>body { margin: 0; background: ${h.palette[0]}; }
${h.edition ? studioCSS : heroCSS}</style>
</head>
<body>
${markup(h)}
<script type="module">
${modules.map((m,i) => `import part${i} from '${base}e/${m.kind}/${m.id}.js';`).join('\n')}

const root = document.querySelector('.motion-hero');
${modules.map((_,i) => `const handle${i} = part${i}(root.querySelector('${selectors[i]}'), ${JSON.stringify(options(h,i))});`).join('\n')}
${h.edition?.model ? `const swatches = root.querySelectorAll('[data-finish]');
for (const swatch of swatches) {
  swatch.addEventListener('click', () => {
    handle0.set({finish:swatch.dataset.finish});
    for (const other of swatches) other.setAttribute('aria-pressed', String(other === swatch));
  });
}` : ''}
const button = root.querySelector('.mh-copy > button');
button.addEventListener('click', () => {
  const more = button.nextElementSibling;
  more.hidden = !more.hidden;
  button.setAttribute('aria-expanded', String(!more.hidden));
});
</script>
</body>
</html>`;
}
