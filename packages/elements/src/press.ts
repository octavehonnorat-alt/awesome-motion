import { at, clamp, color, disc, easeInOut, pill, ranged, reveal, roam, speed, switchable, TAU, veil, wire, type Scope } from 'tachyscope';
import type { Paint, Print } from './prints';

export const paints = (body: string, accent: string, ink = '#191922') => ({
  body: color(body, 'Body'), accent: color(accent, 'Accent'), ink: color(ink, 'Ink'), speed,
});
type Page = Scope<Paint & { speed: number }>;

// Keep the damping ratio constant as the visitor adjusts the speed.
function spring(s: Page, start = 0, stiffness = 260, damping = 20) {
  const v = s.spring(start);
  s.loop(() => {
    v.stiffness = stiffness * s.p.speed ** 2;
    v.damping = damping * s.p.speed;
  });
  return v;
}
const { sin, cos, PI, abs } = Math;
type Canvas = CanvasRenderingContext2D;

function stamp(c: Canvas, mark: Print, paint: Paint, t: number, x: number, y: number, size: number, angle = 0) {
  at(c, x, y, angle, () => mark.draw(c, t, paint), size / 100);
}

/** Large cut-outs. Drag to pose the illustration, click to wind it up. */
export function toy(s: Page, mark: Print, action: 'spin' | 'jump' | 'flip' | 'swing' | 'stretch') {
  s.css('&{padding:0;background:none;display:block;touch-action:pan-y}');
  const pen = s.picture(180, 180), look = spring(s), lean = spring(s), turn = spring(s, 0, 68, 13);
  s.press(w => {
    s.to(look, s.over || s.down ? s.x : 0);
    s.to(lean, s.over || s.down ? s.y : 0);
    if (w === 'down') s.to(turn, turn.target, -1.6);
  });
  s.on('click', () => s.to(turn, turn.target + 1));
  let t = 0;
  s.loop(dt => {
    if (!s.calm) t += dt * s.p.speed * 1.6;
    const c = pen.wipe(), u = turn.x, k = abs(sin(PI*u)), a = t + u*TAU + look.x;
    const [x,y] = mark.path(t * .5);
    const shift = action === 'jump' ? -20*k : action === 'swing' ? -8*k : 0;
    const rotation = action === 'spin' ? u*TAU : action === 'swing' ? sin(u * TAU)*.7 : 0;
    const scale = action === 'stretch' ? 1 + .21*sin(u*TAU) : 1;
    at(c, 8*x + 7*look.x, 6*y + 7*lean.x + shift, rotation + look.x*.23,
      () => mark.draw(c, a, s.p), 1.56 * (action === 'flip' ? cos(u*TAU) : scale), 1.56 / scale);
    return !s.calm;
  });
}

/** Dotted motion study, with a different mechanical path for each print. */
export function chase(s: Page, mark: Print, pattern: 'tail' | 'pair' | 'orbit' | 'echo' | 'relay') {
  const pen = s.picture(210, 156);
  let t = 0;
  s.press();
  s.loop(dt => {
    if (!s.calm) t += dt*s.p.speed*(s.over ? 3.2 : 1.6);
    const c = pen.wipe();
    for (let i = 0; i < 48; i++) {
      const [x,y] = mark.path(i*TAU/48);
      disc(c, x*64, y*44, 1.35, veil(s.p.ink, .42));
    }
    const [x,y] = mark.path(t);
    if (pattern === 'orbit') stamp(c,mark,s.p,t,0,0,78);
    for (let i = 7; i > 0; i--) {
      const [a,b] = mark.path(t-i*.11);
      if (pattern === 'echo' && i%3 === 0) stamp(c,mark,s.p,t-i,a*64,b*44,54-i*5);
      if (pattern === 'orbit' || pattern === 'tail') disc(c,a*64,b*44,9-i,i%2 ? s.p.body : s.p.accent);
    }
    if (pattern === 'relay' || pattern === 'pair') {
      const [a,b] = mark.path(t+PI);
      if (pattern === 'pair') wire(c,s.p.ink,1.8,a*64,b*44,x*64,y*44);
      stamp(c,mark,s.p,-t,a*64,b*44,pattern === 'relay' ? 36-19*sin(t) : 42);
    }
    if (pattern === 'orbit') disc(c,x*64,y*44,10,s.p.accent);
    else stamp(c,mark,s.p,t,x*64,y*44,pattern === 'relay' ? 36+19*sin(t) : 62);
    return !s.calm;
  });
}

export function badge(s: Page, mark: Print, style: 'pin' | 'tag' | 'stamp' | 'key' | 'bubble') {
  const pin = style === 'pin', key = style === 'key', left = style === 'stamp' || style === 'bubble';
  const face = pin || key ? 'var(--ink)' : style === 'tag' ? 'var(--accent)' : '#fffefa';
  const radius = key ? '.55em' : style === 'stamp' ? '0' : style === 'bubble' ? '2em 2em 2em 0' : '5em';
  s.css(`&{display:inline-flex;align-items:center;justify-content:center;gap:.55em;
    flex-direction:${left ? 'row-reverse' : 'row'};background:${face};color:${pin || key ? '#fff' : 'var(--ink)'};
    border-radius:${radius};border:2px ${style === 'stamp' ? 'dashed' : 'solid'} var(--ink);
    box-shadow:0 ${key ? '.32em' : pin ? '0' : '.15em'} var(--ink);
    padding:${left ? '.42em 1.35em .42em .6em' : '.42em .6em .42em 1.35em'};
    font-weight:800;line-height:1.15;transition:translate .12s}
    &:active{translate:0 .12em}& .print{width:2em;height:2em;position:relative;flex:none}`);
  const slot = s.art('<span class="print"></span>'), pen = s.pen({ host: slot, box: [100,100], pad: 10 });
  const bounce = spring(s, 0, 110, 14), lift = spring(s);
  s.press(() => s.to(lift, s.over ? 1 : 0));
  s.on('click', () => s.to(bounce, bounce.target + 1));
  s.loop(() => {
    const u = bounce.x, k = sin(u*PI), t = (u + lift.x*.35)*TAU, [x,y] = mark.path(t);
    const scale = 66 + lift.x*10 + abs(k)*16;
    stamp(pen.wipe(), mark, s.p, t, x*lift.x*6, y*lift.x*6 - (key ? 18*abs(k) : 0), scale,
      pin ? u*TAU : style === 'tag' ? .6*sin(t) : k*.32);
  });
}

export function latch(s: Page, mark: Print, motion: 'roll' | 'bounce' | 'step' | 'vault' | 'squash') {
  s.css('&{display:block;width:148px;height:74px;border-radius:4em;background:none;padding:0}');
  const pen = s.pen({box:[148,74],pad:20}), pos = spring(s, 0, 90, 14);
  const sw = switchable(s, on => s.to(pos, +on));
  s.loop(() => {
    const c = pen.wipe(), u = clamp(pos.x), k = sin(u*PI);
    pill(c,0,0,148,74,motion === 'step' ? 12 : 37,s.p.ink);
    pill(c,0,0,142,68,motion === 'step' ? 10 : 34,sw.on ? s.p.accent : '#fffefa');
    if (sw.on) wire(c,s.p.ink,4,-47,-1,-39,7,-24,-9);
    else { wire(c,s.p.ink,3,30,-7,44,7); wire(c,s.p.ink,3,30,7,44,-7); }
    const y = motion === 'vault' ? -22*k : motion === 'bounce' ? -14*abs(sin(u*TAU)) : 0;
    const x = motion === 'step' ? easeInOut(u)*76-38 : pos.x*76-38;
    at(c,x,y,motion === 'roll' ? TAU*u : .23*sin(u*TAU), () => mark.draw(c,TAU*u,s.p),
      .68 + (motion === 'squash' ? k*.22 : 0), .68 - k*.1);
  });
  return sw.api;
}

export function dial(s: Page, mark: Print, rail: 'arch' | 'steps' | 'wave' | 'slope' | 'dip') {
  const pen = s.picture(240,128), follow = spring(s, .5, 200, 21);
  const slider = ranged(s,pen,x => x/176+.5,u => s.to(follow,u));
  const track = (u: number) => {
    if (rail === 'arch') return 18-40*sin(PI*u);
    if (rail === 'steps') return 21-7*Math.round(u*6);
    if (rail === 'wave') return 13*cos(u*TAU*1.5);
    if (rail === 'dip') return 42*sin(PI*u)-22;
    return 24-u*48;
  };
  s.loop(() => {
    const c = pen.wipe(), u = clamp(follow.x);
    for (let i = 0; i <= 88; i++) {
      const x = 2*i-88, y = track(i/88);
      if (i) wire(c, i/88 <= u ? s.p.ink : veil(s.p.ink,.3), 4, x-2,track((i-1)/88),x,y);
      if (i%11 === 0) disc(c,x,y,5,s.p.ink);
    }
    stamp(c,mark,s.p,TAU*u,176*u-88,track(u),slider.held ? 68 : 58, (u-.5)*.8);
  });
  return slider.api;
}

export function flock(s: Page, mark: Print, formation: 'chain' | 'halo' | 'fan' | 'mirror' | 'swarm') {
  s.room(360,250); s.press();
  const pen = s.pen({under:true}), hand = roam(s,.21);
  const trail = Array.from({length: 9}, () => ({x:0,y:0}));
  let t = 0;
  s.loop(dt => {
    if (!s.calm) t += dt*s.p.speed;
    const c = pen.wipe();
    hand.step(s.calm ? 1 : dt,t);
    const size = Math.min(92,pen.w*.23,pen.h*.3);
    let target: { x: number; y: number } = hand;
    trail.forEach((point,i) => {
      const lag = s.calm ? 1 : 1-Math.exp(-dt*17);
      point.x += (target.x-point.x)*lag;
      point.y += (target.y-point.y)*lag;
      target = point;
      const a = i*TAU/9+t, [x,y] = mark.path(a), d = size*(s.down ? 1.5 : .94);
      if (formation === 'halo') stamp(c,mark,s.p,a,hand.x+d*cos(a),hand.y+d*sin(a),size*.55,a);
      if (formation === 'swarm') stamp(c,mark,s.p,a,point.x+d*x,point.y+d*y,size*.57);
      if (formation === 'fan') stamp(c,mark,s.p,a,hand.x+d*1.6*sin(i*.32-1.28),hand.y-d*cos(i*.32-1.28),size*.53,(i-4)*.26);
      if (formation === 'mirror' && i < 4) stamp(c,mark,s.p,a,(i%2 ? 1 : -1)*point.x,(i<2 ? 1 : -1)*point.y,size*.84);
    });
    if (formation === 'chain') {
      for (let i = trail.length-1; i >= 0; i--) stamp(c,mark,s.p,t-i*.3,trail[i].x,trail[i].y,size*(1-i*.1),.3*sin(t+i));
    }
    return !s.calm;
  });
}

export function textile(s: Page, mark: Print, layout: 'brick' | 'tilt' | 'ripple' | 'weave' | 'scatter') {
  s.room(360,250); s.press();
  const pen = s.pen({under:true}), hand = roam(s);
  let t = 0;
  s.loop(dt => {
    if (!s.calm) t += dt*s.p.speed;
    const c = pen.wipe(), gap = Math.max(66,Math.sqrt(pen.w*pen.h/96));
    hand.step(s.calm ? 1 : dt,t);
    for (let j = -1; j <= pen.h/gap+1; j++) for (let i = -1; i <= pen.w/gap+1; i++) {
      const a = t + i*.83 + j*1.6, [dx,dy] = mark.path(a);
      let x = gap*i-pen.w/2, y = gap*j-pen.h/2;
      if (layout === 'brick') x += (j%2)*gap/2;
      if (layout === 'weave') y += gap*.28*sin(i*PI/2+t);
      if (layout === 'scatter') { x += dx*gap*.29; y += dy*gap*.29; }
      const d = Math.hypot(hand.x-x,hand.y-y)/gap, k = Math.exp(-d*d*.42);
      const r = layout === 'tilt' ? Math.atan2(hand.y-y,hand.x-x) : .22*sin(a)+k*PI;
      const size = layout === 'ripple' ? .61+.25*cos(d*3-t*3) : .67+.36*k;
      stamp(c,mark,s.p,a,x+dx*gap*k*.3,y+dy*gap*k*.3,gap*size,r);
    }
    return !s.calm;
  });
}

export function poster(s: Page, mark: Print, layout: 'polaroid' | 'postage' | 'cover' | 'deck' | 'pass') {
  const pass = layout === 'pass', deck = layout === 'deck';
  s.css(`&{background:#fffefa;color:var(--ink);width:${pass ? '15em' : '10.5em'};max-width:100%;
    box-sizing:border-box;display:block;padding:.6em;border:2px solid var(--ink);
    border-radius:${deck ? '1.2em' : '.3em'};text-align:center;font-weight:800;
    box-shadow:${deck ? '5px 5px white,7px 7px var(--ink),11px 11px white,13px 13px var(--ink)' : '4px 5px var(--ink)'}}
    & .print{display:block;position:relative;background:var(--accent);height:${pass ? '5' : '8'}em;
    margin-bottom:.45em;overflow:hidden;border-radius:${layout === 'cover' ? '50%' : '.2em'};
    ${layout === 'postage' ? 'outline:3px dashed white;outline-offset:-6px' : ''}}`);
  const frame = s.art('<span class="print"></span>',true), pen = s.pen({host:frame});
  const u = spring(s), v = spring(s), raise = spring(s);
  s.press(() => {
    s.to(u,s.over ? s.x : 0); s.to(v,s.over ? s.y : 0); s.to(raise,s.over ? 1 : 0);
  });
  s.loop(() => {
    const c = pen.wipe(), a = u.x*2 + v.x + raise.x*3, [x,y] = mark.path(a);
    s.el.style.transform = `perspective(500px) rotateY(${u.x*16}deg) rotateX(${-v.x*16}deg) rotate(${layout === 'polaroid' ? -5 + 6*raise.x : 0}deg)`;
    for (const i of pass ? [-1,0,1] : [0]) stamp(c,mark,s.p,a+i,i*pen.w*.32+10*x,9*y,pen.h*.88,a*.16);
  });
}

export function curtain(s: Page, mark: Print, style: 'fold' | 'blinds' | 'circle' | 'sweep' | 'split') {
  s.css('&{display:block;border-radius:1em;padding:1.5em;font-weight:800;background:#fffefa;color:var(--ink);overflow:hidden;min-width:11em;min-height:7em}');
  const pen = s.pen();
  return reveal(s,() => 1.6/s.p.speed,u => {
    const c = pen.wipe(), w = pen.w, h = pen.h, k = easeInOut(u);
    if (u >= 1) return;
    if (style === 'circle') disc(c,0,0,Math.hypot(w,h)*(1-k),s.p.accent);
    else for (let i = 0; i < 10; i++) {
      const d = easeInOut(clamp(u*1.5-i*.055));
      const x = style === 'sweep' ? d*w : style === 'split' ? (i%2 ? 1 : -1)*k*w : 0;
      const width = style === 'fold' ? w*(1-d) : w;
      const height = style === 'blinds' ? h/10*(1-d) : h/10;
      pill(c,x,(i-4.5)*h/10,width,height+1,0,s.p.accent);
    }
    const [x,y] = mark.path(TAU*k);
    stamp(c,mark,s.p,TAU*k,x*w*.38*k,y*h*.4*k,h*.88*(1-k),k*PI);
  });
}

export function lettering(s: Page, mark: Print, style: 'float' | 'bend' | 'wave' | 'fan' | 'stretch') {
  s.css('&{position:relative;display:inline-block;font-weight:900;letter-spacing:-.06em;line-height:1.1;color:var(--ink);padding:.36em 0}');
  const letters = s.split(), pen = s.pen({pad:18}), kick = spring(s, 0, 64, 13);
  s.press(w => { if (w === 'over' || w === 'down') s.to(kick,kick.target+1); });
  let t = 0;
  s.loop(dt => {
    if (!s.calm) t += dt*s.p.speed*1.8;
    const a = t+kick.x*TAU, c = pen.wipe();
    letters.forEach((letter,i) => {
      const u = i/Math.max(1,letters.length-1)-.5, [x,y] = mark.path(a+i*.66);
      const skew = style === 'bend' ? x*18 : 0;
      const angle = style === 'fan' ? u*48*sin(a) : style === 'float' ? x*12 : 0;
      const lift = style === 'wave' ? .18*sin(a+i) : .12*y;
      letter.style.transform = `translateY(${lift}em) skewX(${skew}deg) rotate(${angle}deg) scaleY(${style === 'stretch' ? 1+.28*x : 1})`;
    });
    const [x,y] = mark.path(a);
    stamp(c,mark,s.p,a,cos(a*.65)*s.w*.46,-s.h*.34+y*s.h*.06,s.h*.28,x*.5);
    return !s.calm;
  });
}
