import type { Hero } from './heroes';

export type Collection = 'Product'|'Software'|'Editorial'|'Experimental';
export type Composition = 'launch'|'billboard'|'arch'|'right'|'instrument'|'above'|'duo'|'bleed'|'poster'|'console'|'window'|'folio';
export interface Edition {
  group: Collection;
  layout: Composition;
  reference: string;
  caption: string;
  trim: string;
  model?: boolean;
  options?: Record<string,number|string>;
}
type Spec = [id:string,name:string,category:string,layout:Composition,reference:string,art:string,
  paper:string,ink:string,trim:string,title:string,intro:string,action:string,detail:string,caption:string,options?:Edition['options']];

function series(group:Collection, designs:Spec[]):Hero[]{
  return designs.map(([id,name,category,layout,reference,art,paper,ink,trim,title,intro,action,detail,caption,options])=>({
    id,name,category,title,intro,action,detail,art,button:'arrow-shift',palette:[paper,ink,trim],layout:'split',
    edition:{group,layout,reference,caption,trim,model:group==='Product',options},
  }));
}

const products=series('Product',[
  ['aura-max','Aura Max','Spatial audio','launch','Apple','studio-headset','#f6f6f7','#121214','#0667dc',
   'Sound, in full.','Over-ear headphones. Soft memory foam, spun aluminium and room for every note.','Explore Aura','40 mm drivers · 30 hours per charge · 262 g','A01 / Polished silver'],
  ['strata','Strata','Compute','instrument','NVIDIA','tensor-stack','#090f18','#effaff','#56f2d5',
   'Parallel by design.','A modular inference engine that fits three independent compute layers into a single rack.','See architecture','Compute, memory and networking scale independently.','ST–03 / Neural processor'],
  ['meridian-pro','Meridian','Mobile','billboard','Apple','titanium-phone','#080909','#f3eee6','#d7bd99',
   'One Pro','Precision in titanium. Three focal lengths in your pocket.','Tech specs','14, 28 and 74 mm lenses · 6.2-inch OLED · USB-C','Natural titanium / 256 GB'],
  ['noon-02','Noon','Lighting','arch','Flos','dome-light','#e8e4da','#322721','#ab3714',
   'A softer hour.','A low dome in spun steel casts a warm pool of light across your table.','Dimensions','Height 34 cm · Diameter 32 cm · Dimmable LED','02 / Burnt persimmon'],
  ['forma-lab','Forma','Creative technology','right','Spline','liquid-knot','#201b30','#fbf7ff','#bfa6ff',
   'Bend reality.','A material playground for designers who think in three dimensions.','Try a material','Drag the knot to study its highlights. Click to turn it through 360°.','Study 08 / Liquid violet'],
  ['trail-42','Traverse','Sports watch','instrument','Garmin','field-watch','#151615','#ffffff','#ff742f',
   'Off the clock.','A field watch for long trails, short daylight and the quiet miles in between.','View build','42 mm steel case · Sapphire crystal · Woven sport strap','TR–42 / Expedition'],
  ['refrakt','Refrakt','Photography','duo','Leica','rangefinder','#edeae4','#161615','#bc261c',
   'Light. Held still.','A compact full-frame rangefinder with a manual aperture ring and a fixed 35 mm lens.','View optics','35 mm ƒ/2 · Seven elements in five groups · Close focus 30 cm','Series R / Silver'],
  ['vow','Vow','Fine jewellery','folio','Cartier','orbit-bands','#f8eee2','#45291c','#764532',
   'Inseparable','Twin bands of polished gold and silver. Two arcs, one continuous gesture.','The making','Each band is cast separately, joined by hand and polished in three stages.','Collection N° 07 / Duet'],
  ['mono-six','Mono / Six','Home audio','right','Bang & Olufsen','wave-speaker','#ecece6','#182122','#263939',
   'Room to listen.','A bookshelf speaker tuned for close listening, from the first breath to the last decay.','Specifications','Two-way cabinet · 130 mm woofer · 25 mm silk dome','06 / Limestone'],
  ['subunit','Subunit','Biotechnology','arch','DeepMind','double-helix','#071932','#effaff','#95dbff',
   'Inside the helix.','Follow the geometry of a molecule, one base pair at a time.','Lab notes','The paired ribbons spiral around a common axis. Drag to compare the two grooves.','Atlas 01 / Molecular structure'],
  ['nine-keys','Input','Workspace','launch','Teenage Engineering','macro-pad','#e9e9ea','#18191b','#cf390a',
   'Small control.','Eight tactile switches. One precision dial. A shortcut to the tools you use most.','Key map','Top row · Tools. Middle · Transport. Bottom · Macros. Turn the dial to scrub.','MK–09 / Graphite'],
  ['arcjet','Arcjet','Aerospace','above','SpaceX','turbine','#0e1013','#f4f4f5','#bbcfff',
   'THRUST','An electric ducted fan for the next generation of light aircraft.','Flight notes','The swept blades guide air through a compact annular duct.','AX—23 / Propulsion'],
]);

const software=series('Software',[
  ['ledger-flow','Flowline','Payments','window','Stripe','tilt-frame','#fafaff','#122b50','#6355f5',
   'Payments that go further.','Bring sales, subscriptions and payouts into one dashboard, in every market you serve.','View fees','Domestic payments start at 1.4% + 20¢ with no monthly minimum.','Global payments'],
  ['drift-ops','Drift','Project management','console','Linear','tilt-frame','#0b0c11','#f5f6fb','#acb5ff',
   'Make progress visible.','Plan a release, assign issues and follow the work from first sketch to production.','See the workflow','Triage new issues, map them to milestones and close the loop with release notes.','Platform / Projects'],
  ['sound-index','Tempo','Music discovery','duo','Spotify','tilt-frame','#111512','#f5fff6','#a2ff49',
   'In your rotation.','A listening journal for every track you keep coming back to.','See your week','Tuesday · Slow mornings. Friday · Floor fillers. Sunday · Deep listening.','Listening report / 07'],
  ['paper-trail','Folio','Writing workspace','right','Notion','tilt-frame','#fffdf7','#191911','#1f201c',
   'Room for ideas.','Collect thoughts, link your references and turn loose notes into a finished draft.','View outline','Start with a question. Gather three sources. Sketch an argument. Rewrite it for a friend.','A shared notebook'],
  ['prism-deploy','Prism','Deployment','instrument','Vercel','tilt-frame','#030303','#f7f7f7','#ffffff',
   'Ship at the edge.','Build once. Preview each change in isolation and deploy to a global network.','Quick start','Create a project, connect your repository and select the production branch.','Edge / Runtime'],
  ['peers','Peers','Team chat','launch','Slack','tilt-frame','#f5eeff','#40134e','#62186c',
   'Meet in the middle.','Bring people, files and decisions together in a shared channel for each project.','See channels','Start with #studio for briefs, #launch for updates and #wins for small celebrations.','Team workspace'],
  ['switchboard','Relay','Automation','right','Zapier','tilt-frame','#f6f3ed','#191612','#c44208',
   'Let work flow.','Connect a form, a spreadsheet and your team chat in a few steps.','Sample workflow','When a request arrives, add a row, assign an owner and send a notification.','Workflow builder'],
  ['tally-card','Vault','Digital banking','arch','Revolut','tilt-frame','#dcdffc','#121333','#252276',
   'Move money freely.','A card for daily spending, instant transfers and the occasional trip abroad.','Card controls','Set a spending cap, pause online purchases or freeze a misplaced card.','Everyday account'],
  ['hue-kit','Huekit','Design tool','window','Figma','tilt-frame','#fff5e3','#171814','#1c1917',
   'Draw it together.','A shared design surface for your first sketch and your last pixel.','Open toolkit','Mix vector shapes, editable text and reusable components on one canvas.','Design / Collaborate'],
  ['nimbus-data','Nimbus','Analytics','console','Datadog','tilt-frame','#101526','#f8fbff','#6be5f5',
   'Know what changed.','Compare latency, errors and traffic on the same timeline before you open a log.','Read incident','09:42 UTC · The image cache warmed up after deployment. Latency returned to 34 ms.','Observability / Live'],
  ['loop-day','Loopday','Scheduling','duo','Google Calendar','tilt-frame','#f3f8ff','#173269','#235fde',
   'Time well spent.','Plan your week around focus time, with shared availability for everything else.','See agenda','09:00 Planning · 10:30 Design review · 14:00 Focus block','Week 24 / Local time'],
  ['lumen-ai','Lumen','AI workspace','above','OpenAI','tilt-frame','#e5ece8','#142c25','#21493b',
   'Ask a little more.','A quiet place to ask questions across your team’s working documents.','Sample prompt','Which decisions from our last review are still waiting for an owner?','Knowledge search'],
]);

const editorial=series('Editorial',[
  ['pace-club','Pace Club','Running','poster','Nike','tilt-frame','#ff572c','#100f0e','#181612',
   'Run wild.','A city running club for early risers and late finishers. All paces welcome.','Meet point','Saturday, 07:30 · East gate · Choose a 5 km or 10 km loop.','City series / 01'],
  ['isola','Isola','Travel','bleed','Airbnb','tilt-frame','#306d82','#fffcea','#fffcea',
   'Leave the map.','A collection of quiet island stays along the coast of the Adriatic.','View itinerary','Three nights on Vis, two on Korčula and a final swim off Lastovo.','43°03′ N / 16°11′ E'],
  ['offset-press','Offset','Publishing','folio','Pentagram','tilt-frame','#f6efdb','#29221e','#251d19',
   'Bound to last.','Limited print runs on architecture, type and the life of cities.','New arrivals','Issue 12 · Public spaces. Issue 13 · Letters from the street.','Printed matter / 013'],
  ['atlas-house','Atlas Haus','Architecture','duo','Snøhetta','tilt-frame','#edece5','#24241c','#33352e',
   'Space to pause.','A courtyard house built around the path of the afternoon sun.','Project notes','Lime plaster, board-formed concrete and a deep south-facing loggia.','Residence 18 / Porto'],
  ['lune-parfum','Lune','Fragrance','arch','Aesop','tilt-frame','#e8d8c6','#38241a','#482f1d',
   'Bois de nuit.','A warm skin scent with a bright opening of bitter orange and black tea.','Scent notes','Heart · iris and cedarwood. Base · smoked vetiver, amber and moss.','Eau de parfum / 50 ml'],
  ['form-athletics','Form Athletics','Cycling','poster','Rapha','tilt-frame','#153ccc','#fff6e3','#fff6e3',
   'Ride on.','Technical kit for long climbs and the ride back into town.','View the route','94 km · 1,160 m ascent · Two food stops and one high pass.','Road collection / 04'],
  ['solstice-cinema','Solstice','Cinema','bleed','MUBI','tilt-frame','#12101d','#fff4dc','#fff4dc',
   'Last light','A season of slow cinema set in the long hours between dusk and dawn.','Screenings','Friday 20:30 · The Crossing. Sunday 19:00 · Soft Horizon.','A season in four films'],
  ['atelier-pli','Pli','Fashion','right','Issey Miyake','tilt-frame','#ece9df','#1d1b19','#2e2a27',
   'The fold.','Sculptural pleats that open with each step and settle back into a line.','Fabric notes','Heat-set folds in a featherweight weave. Pack flat and hang to release.','Collection / Volume 6'],
  ['transit-type','Transit','Typography','poster','Bauhaus','tilt-frame','#ffdf32','#111111','#111111',
   'TYPE IN MOTION','A new type specimen for stations, crossings and places we pass through.','View weights','Light · Book · Medium · Bold · Black. Each weight includes tabular figures.','Specimen / T–05'],
]);

const experimental=series('Experimental',[
  ['field-trip','Field Trip','Outdoor gear','window','Patagonia','contour-map','#eae8d5','#143429','#174232',
   'Take the long way.','Trail maps and field-tested gear for walking beyond the last signpost.','Pack list','Shell, base layer, trail map, water filter and a spare pair of socks.','Traverse / 021'],
  ['marea-club','Marea','Swim club','duo','Arena','swimming-pool','#d8faef','#004548','#005e64',
   'In your lane.','Pool sessions for distance swimmers, first-timers and everyone in between.','Lane times','Open swim from 6 am. Technique classes at 7:30 and noon.','Poolside / 50 m'],
  ['night-mirror','Mirror Room','Nightlife','billboard','Boiler Room','disco-ball','#160d29','#fff7fa','#ffa3dd',
   'After hours','One dance floor, one mirror ball and a long night ahead.','Lineup','22:00 Yara · 00:00 Finn Moss · 02:00 Radio Sol','Room 2 / Doors 22:00'],
  ['signal-house','Signal House','Sound design','right','Ableton','moire','#ededec','#20201e','#20201e',
   'Between frequencies.','A studio for sonic identities, field recordings and custom sound libraries.','Our process','Record, layer and tune. We deliver a sound palette and a usage guide.','Sound studio / Berlin',{one:'#161619',two:'#595660',paper:'#f4f2ee',ring:9}],
  ['cubo-school','Cubo','Education','launch','Duolingo','puzzle-cube','#e7f2ff','#15215a','#254ddd',
   'Think in turns.','Build spatial intuition with a new hands-on puzzle every morning.','How to play','Click the cube to advance one turn. Study what changes on the other faces.','Daily challenge / 08'],
  ['ember-lab','Ember','Interior design','instrument','Tom Dixon','lava-lamp','#241116','#ffeee4','#ff8964',
   'Living light.','A slow sculpture in warm glass for the corner you read in.','Care guide','Place on a level surface, away from direct sun. Let the glass cool before moving.','Object 04 / Amber'],
  ['ink-tide','Ink Tide','Stationery','folio','Paper Republic','marbled-paper','#e8dccc','#321f19','#512d23',
   'No two alike.','Hand-marbled papers for book covers, letters and the inside of a drawer.','The technique','Float mineral pigment on a bath, comb the surface and lift the pattern onto paper.','Paper studies / 11',{one:'#942923',two:'#143956',three:'#ddaf60'}],
  ['verano','Verano','Travel journal','window','Monocle','halftone-sunset','#fff1d2','#293052','#313159',
   'South, slowly.','A summer guide to the last ferries and first cafés of the Mediterranean.','Read a letter','From the harbour at six, the islands look close enough to walk to.','Letter 09 / Sicily'],
  ['align-studio','Align','Print festival','poster','OFFF','kaleidoscope','#ef98bb','#200f26','#210f27',
   'New angles.','Three days of moving posters, print workshops and live type experiments.','Schedule','10:00 Open studio · 14:00 Screen printing · 18:00 Artist talks','Graphic arts / Hall B'],
  ['field-notes','Night Field','Nature reserve','bleed','National Geographic','fireflies','#0d2217','#fff6cd','#f5df62',
   'Stay after dark.','A guided night walk through the meadows at the edge of the forest.','Walk details','Meet at the visitor centre at sunset. Leave bright lights at home.','Wildlife / Nocturnal'],
  ['plain-sight','Plain Sight','Optical art','above','Tate','op-checks','#f3f1ec','#17171a','#262329',
   'Look twice.','An exhibition about the tricks our eyes play when lines and shapes collide.','Entry times','Wednesday to Sunday · Timed entry every half hour from 10:00 to 17:00.','Gallery 03 / Perception'],
  ['soft-serve','Soft Serve','Bakery','arch','Glossier','doughnut','#fee0e8','#731541','#9c2059',
   'Glazed over.','Slow-raised dough, a crackly glaze and a tiny bakery by the canal.','Today’s menu','Brown butter · Raspberry rose · Lemon poppy seed. Baked at 8 and 11.','Small batch / Nº 04'],
]);

// Sequence the front page like a portfolio. Each collection retains its own order.
export const editions = products.flatMap((item,i)=>[item,software[i],editorial[i],experimental[i]].filter(Boolean));
