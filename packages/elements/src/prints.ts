// The prints share a 100 × 100 drawing area. A turn is one cycle, in radians.
// Each path describes the silhouette's travel in units of its radius.
import { arc, at, disc, oval, pill, poly, TAU, tint, wire } from 'tachyscope';

export interface Paint { body: string; accent: string; ink: string }
export interface Print {
  path(t: number): [number, number];
  draw(c: CanvasRenderingContext2D, t: number, p: Paint): void;
}
const { cos, sin, abs, PI } = Math;
const white = '#fffefa';
type Canvas = CanvasRenderingContext2D;
function edge(c: Canvas, color: string, width = 2) {
  c.lineJoin = c.lineCap = 'round';
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function shape(c: Canvas, d: string, fill: string, stroke?: string) {
  const path = new Path2D(d);
  c.fillStyle = fill;
  c.fill(path);
  if (stroke) {
    c.lineJoin = 'round';
    c.lineWidth = 2;
    c.strokeStyle = stroke;
    c.stroke(path);
  }
}
function face(c: Canvas, t: number, ink: string) {
  const blink = 1 - .93 * Math.pow(Math.max(0, cos(t - 3)), 120);
  for (const x of [-7, 7]) oval(c, x + sin(t) * 2, -5, 2.8, 6 * blink, ink);
  arc(c, 0, 0, 12, .28, PI - .28, ink, 2.5);
  for (const x of [-12, 12]) wire(c, ink, 2, x - 1.8, 4 + Math.sign(x), x + 1.8, 4 - Math.sign(x));
}
function rays(c: Canvas, n: number, r: number, inner: number, color: string) {
  const points = [];
  for (let i = 0; i < 2 * n; i++) {
    const a = i * PI / n, d = i % 2 ? inner : r;
    points.push(d * sin(a), -d * cos(a));
  }
  poly(c, color, ...points);
}

export const daisy: Print = {
  path: t => [cos(t) * sin(3*t), sin(t) * sin(3*t)],
  draw(c, t, { body, accent, ink }) {
    at(c, 0, 0, t * .25, () => {
      for (const [offset, color] of [[2.3, ink], [0, body]] as const) {
        for (let i = 0; i < 9; i++) at(c, 0, 0, i * TAU / 9, () => {
          oval(c, 0, -27, 12.9 + offset, 18 + offset + 1.5 * sin(i * 2 + t), color);
        });
      }
      disc(c, 0, 0, 29, body);
      for (let i = 0; i < 9; i++) at(c, 0, 0, (i + .5) * TAU / 9, () => {
        wire(c, ink, 1.5, 0, -36, 0, -32);
        oval(c, 9, -38, 2.8, 1.2, '#ffffff93', -.5);
      });
    });
    disc(c, 0, 0, 23, accent); edge(c, ink);
    at(c, 0, 0, -.18 + .16 * sin(t), () => face(c, t, ink), 1.16);
  },
};

export const saturn: Print = {
  path: t => [cos(t), .44 * sin(t) - .38 * cos(t)],
  draw(c, t, { body, accent, ink }) {
    at(c, 0, 0, -.41 + .16 * sin(t), () => {
      oval(c, 0, 0, 48, 15, accent); edge(c, ink);
      disc(c, 0, 0, 32, body); edge(c, ink);
      arc(c, 1, 0, 26, 3.65, 4.4, white, 3);
      arc(c, 0, 0, 26, .65, 1.5, tint(body, -.2), 5);
      shape(c, 'M-48 0 C-48 20 48 20 48 0 L32 -2 C32 7 -32 7 -32 -2Z', accent, ink);
      wire(c, white, 2, -36, 6, -29, 8, -20, 9.5);
      disc(c, 40 * cos(t), -28 + 9 * sin(t), 5.3, accent); edge(c, ink, 1.6);
    });
  },
};

export const nova: Print = {
  path: t => [sin(t) ** 3, cos(t) ** 3],
  draw(c, t, { body, accent, ink }) {
    at(c, 0, 0, .22 + .18 * cos(t), () => {
      at(c, 0, 0, -t / 7, () => { rays(c, 14, 47, 28 + sin(3*t)*4, body); edge(c, ink); });
      for (const x of [-13, 13]) oval(c, x, 5, 5, 2.8, accent);
      face(c, t, ink);
    });
  },
};

export const vinyl: Print = {
  path: t => [.76 * cos(t) + .22 * cos(4*t), .76 * sin(t) + .22 * sin(4*t)],
  draw(c, t, { body, accent, ink }) {
    disc(c, 0, 0, 44, ink);
    for (let r = 21; r <= 42; r += 3) {
      arc(c, 0, 0, r, 0, TAU, '#ffffff34', .65);
      for (const a of [t, t + PI]) arc(c, 0, 0, r, a, a + .46, '#ffffff77', 1.3);
    }
    disc(c, 0, 0, 18, body);
    arc(c, 0, 0, 13, t, t + PI, accent, 7);
    disc(c, 0, 0, 3.5, white);
    at(c, 36, -36, .34 + .14 * sin(t), () => {
      wire(c, ink, 7, 0, 0, 0, 32, -6, 43);
      wire(c, white, 3, 0, 0, 0, 32, -6, 43);
      disc(c, 0, 0, 7, accent); edge(c, ink);
    });
  },
};

export const orange: Print = {
  path: t => [sin(t), .8 - 1.7 * abs(sin(2*t))],
  draw(c, t, { body, accent, ink }) {
    at(c, 0, 0, t, () => {
      disc(c, 0, 0, 41, body); edge(c, ink);
      disc(c, 0, 0, 36, white);
      for (let i = 0; i < 8; i++) at(c, 0, 0, i * PI / 4, () => {
        at(c, 0, -3 * (1 + sin(t * 3 + i)), 0, () => {
          shape(c, 'M-2 -6 Q0 -3 2 -6 L10 -25 Q11 -31 0 -31 Q-11 -31 -10 -25Z', i % 2 ? accent : body);
          oval(c, -3, -21, 1, 4, white, -.14);
        });
      });
    });
  },
};

export const sail: Print = {
  path: t => [cos(t), .25 * sin(t*3) - .24 * sin(t)],
  draw(c, t, { body, accent, ink }) {
    at(c, 0, 2 * cos(2*t), .16 * sin(t), () => {
      wire(c, ink, 2, -3, -42, -3, 18);
      shape(c, 'M-3 -42 L-20 -37 L-3 -32Z', body, ink);
      shape(c, 'M-8 -26 L-8 9 L-35 9Z', white, ink);
      shape(c, 'M2 -35 Q' + (21 + 10 * cos(t)) + ' -23 30 9 L2 9Z', body, ink);
      poly(c, accent, -39, 15, 41, 15, 24, 31, -27, 31); edge(c, ink);
      wire(c, ink, 2, -32, 23, 31, 23);
    });
    for (let i = -2; i <= 2; i++) arc(c, i * 18, 30 + 2*sin(2*t+i), 11, .65, 2.5, ink, 2.5);
  },
};

export const summit: Print = {
  path: t => [cos(t), .85 - 1.7 * abs(cos(t) * 2 % 1)],
  draw(c, t, { body, accent, ink }) {
    disc(c, 23*cos(t), -17 - 10*sin(t), 14, accent); edge(c, ink);
    poly(c, tint(body, -.28), 1, 32, 23, -10, 48, 32); edge(c, ink);
    poly(c, body, -48, 32, -9, -34, 30, 32); edge(c, ink);
    poly(c, white, -25, -7, -9, -34, 7, -7, -4, -11, -9, -6, -15, -12); edge(c, ink);
    poly(c, '#0002', -9, -6, -4, -10, 7, -6, 28, 31, 1, 31);
    for (let i = 0; i < 3; i++) pill(c, 21*sin(t+i), 15 + i*6, 24, 4, 2, white);
  },
};

export const butterfly: Print = {
  path: t => [sin(t), sin(2*t) * .75],
  draw(c, t, { body, accent, ink }) {
    for (const side of [-1, 1]) {
      wire(c, ink, 2, 0, -9, 8*side, -30, 14*side, -33);
      disc(c, 14*side, -33, 2.5, ink);
      at(c, 0, 0, 0, () => {
        shape(c, 'M2 0 C67 -25 24 61 6 29Z', accent, ink);
        shape(c, 'M2 0 C12 -41 60 -49 44 -12 Q35 5 2 7Z', body, ink);
        oval(c, 30, -16, 8, 12, ink, .75);
        disc(c, 31, -17, 5, accent);
        disc(c, 16, 16, 5, body); edge(c, ink);
      }, side * (.74 + .26*cos(4*t)), 1);
    }
    oval(c, 0, 5, 4, 23, ink);
  },
};

export const koi: Print = {
  path: t => [.88 * sin(t + cos(t)), .47 * cos(t * 3)],
  draw(c, t, { body, accent, ink }) {
    at(c, 1, 0, sin(t)*.18, () => {
      at(c, -21, 0, .5*sin(3*t), () => {
        poly(c, accent, 0, 0, -22, -18, -18, 0, -22, 18); edge(c, ink);
      });
      oval(c, 6, 0, 34, 22, body); edge(c, ink);
      arc(c, 36, 0, 21, 1.86, 4.38, ink, 2);
      disc(c, 26, -4, 5, ink); disc(c, 25, -5, 1.6, white);
      for (let i = -1; i <= 1; i++) arc(c, -14, i*10, 6, -1, 1, accent, 3);
      oval(c, 1, 5, 10, 5, accent, -.24 + .4*cos(3*t)); edge(c, ink);
    });
    disc(c, 38, -21 - 13 * sin(t), 4, white); edge(c, ink);
  },
};

export const sprout: Print = {
  path: t => [.52 * sin(4*t) * cos(t), .9 * cos(t)],
  draw(c, t, { body, accent, ink }) {
    at(c, 0, 30, .14 * sin(t), () => {
      wire(c, ink, 3, 0, 0, 0, -57);
      for (const [i, side] of [-1, 1, -1, 1].entries()) at(c, 0, -10-i*11, -.22*side*sin(t+i), () => {
        shape(c, 'M0 0 Q1 -26 36 -25 Q34 3 0 0Z', i % 2 ? body : accent, ink);
        wire(c, ink, 1.6, 0, 0, 23, -16);
      }, side * (1 - i*.09), 1);
    });
    pill(c, 0, 34, 48, 10, 5, ink);
  },
};

export const bolt: Print = {
  path: t => [.58 * sin(t) + .34 * sin(5*t), cos(t)],
  draw(c, t, { body, accent, ink }) {
    at(c, 2*sin(6*t), 3*cos(4*t), .08 * sin(t), () => {
      for (const [d, color] of [[5, ink], [0, body]] as const) at(c, d, d, 0, () => {
        poly(c, color, 9,-45, -32,5, -6,5, -17,41, 32,-10, 6,-10); edge(c, ink);
      });
      wire(c, white, 3, -19, -1, -2, -22);
    });
    for (const i of [-1, 1]) at(c, i*28, i*25, t, () => { rays(c, 4, 8 + 4*sin(t*3), 3, accent); edge(c, ink, 1.4); });
  },
};

export const gem: Print = {
  path: t => [Math.asin(sin(t))*.6, Math.asin(cos(t))*.6],
  draw(c, t, { body, accent, ink }) {
    const x = 14 * sin(t);
    poly(c, body, 0,41, -45,-10, -27,-33, 27,-33, 45,-10); edge(c, ink);
    poly(c, accent, x,-33, x+19,-10, 0,41, x-19,-10); edge(c, ink);
    wire(c, ink, 2, -27,-33,x-19,-10, x+19,-10,27,-33);
    wire(c, ink, 2, -45,-10,45,-10);
    poly(c, '#fff8', x,-31, x-17,-11, x+17,-11);
    raysAt(c, -26, -16, t, white);
    raysAt(c, 28, 15, t+1, ink);
  },
};
function raysAt(c: Canvas, x: number, y: number, t: number, color: string) {
  at(c, x, y, t*.5, () => rays(c, 4, 8 + 5*cos(3*t), 2.5, color));
}

export const radar: Print = {
  path: t => [cos(2*t) * sin(t), sin(2*t) * sin(t)],
  draw(c, t, { body, accent, ink }) {
    disc(c, 0, 0, 42, ink);
    for (let r = 12; r <= 36; r += 12) arc(c, 0, 0, r, 0, TAU, body, 1.2);
    wire(c, body, 1, 0, -36, 0, 36); wire(c, body, 1, -36, 0, 36, 0);
    at(c, 0, 0, t, () => {
      for (let i = 0; i < 24; i++) {
        c.globalAlpha = (24-i)/32;
        wire(c, body, 2, 0, 0, 36*cos(i*.05), -36*sin(i*.05));
      }
      c.globalAlpha = 1;
      wire(c, white, 2, 0,0,36,0);
    });
    for (let i = 1; i < 4; i++) disc(c, 9*i*cos(i*2), 9*i*sin(i*2), 3 + 2*cos(t-i*2), accent);
  },
};

export const eye: Print = {
  path: t => [cos(t), sin(t) * (.8 - .45*abs(cos(t)))],
  draw(c, t, { body, accent, ink }) {
    const blink = 1 - .92 * Math.max(0, cos(t - 3)) ** 24;
    at(c, 0, 0, 0, () => {
      shape(c, 'M-46 0 Q0 -60 46 0 Q0 60 -46 0Z', white, ink);
      disc(c, 14*sin(t), 0, 19, body); edge(c, ink);
      disc(c, 16*sin(t), 0, 10, ink); disc(c, 16*sin(t)-4, -4, 4, white);
    }, 1, blink);
    for (let i = -2; i <= 2; i++) at(c, i*13, (-35+i*i*2.7)*blink, i*.25, () => {
      wire(c, ink, 3, 0,0,0,-8);
      disc(c, 0, -8, 2, accent);
    });
  },
};

export const cassette: Print = {
  path: t => [Math.tanh(3*sin(t)), .6*Math.tanh(3*cos(t))],
  draw(c, t, { body, accent, ink }) {
    pill(c, 0, 0, 92, 63, 6, body); edge(c, ink);
    pill(c, 0,-4, 80, 42, 4, white); edge(c, ink);
    pill(c, 0,-1, 64, 21, 11, ink);
    for (const x of [-21, 21]) at(c, x, -1, t*2, () => {
      disc(c, 0,0,8,accent); rays(c, 6,7,3,ink);
    });
    poly(c, accent, -30,31, -26,21, 26,21, 30,31); edge(c, ink);
    for (let i = 0; i < 10; i++) pill(c, i*7-32,-18,4,6+4*cos(i + 5*t),1,body);
  },
};

export const rocket: Print = {
  path: t => [.68 * sin(t), .88*cos(t) - .1*sin(6*t)],
  draw(c, t, { body, accent, ink }) {
    at(c, 2, -2, .65 + .22*sin(t), () => {
      poly(c, accent, -9,24,0,42+6*sin(8*t),9,24); edge(c, ink);
      shape(c, 'M-25 34 Q-29 5 0 0 Q29 5 25 34 L0 20Z', body, ink);
      shape(c, 'M-11 24 Q-26 -13 0 -47 Q26 -13 11 24Z', white, ink);
      shape(c, 'M-12 -25 Q-9 -36 0 -47 Q9 -36 12 -25Z', body, ink);
      disc(c, 0, -5, 10, accent); edge(c, ink); disc(c, -3, -8, 3, white);
    });
  },
};

export const cloud: Print = {
  path: t => [.9*cos(t), -.23*cos(2*t) + .39*sin(t)],
  draw(c, t, { body, accent, ink }) {
    disc(c, 18, -18, 19, accent); edge(c, ink);
    for (let i = -2; i <= 2; i++) {
      const u = (1 + sin(t*2+i)) / 2;
      wire(c, body, 4, 13*i, 17+14*u, 13*i-3, 24+14*u);
    }
    at(c, 3*sin(t), 3*cos(t), 0, () => {
      shape(c, 'M-29 15 C-48 15 -47 -15 -30 -15 C-23 -41 8 -33 10 -16 C19 -24 31 -15 30 -9 C48 -9 47 15 31 15Z', white, ink);
      at(c, -4,-4,0, () => face(c,t,ink), .8);
    });
  },
};

export const cherry: Print = {
  path: t => [.84*sin(t), .43*cos(2*t) - .32*cos(t)],
  draw(c, t, { body, accent, ink }) {
    for (const i of [-1, 1]) at(c, 0,-31, -i*(.43+.19*sin(2*t+i)), () => {
      wire(c, ink, 3, 0,0,0,50);
      disc(c, 0,56,17,body); edge(c, ink);
      arc(c, 1,56,12,3.55,4.35,white,3);
    });
    shape(c, 'M0 -31 Q13 -50 39 -33 Q19 -18 0 -31Z', accent, ink);
    wire(c, ink, 1.7, 0,-31,24,-33);
  },
};

export const ghost: Print = {
  path: t => [sin(t) * .8, sin(3*t) * .5 + .26*cos(t)],
  draw(c, t, { body, accent, ink }) {
    at(c, 0, -5*sin(2*t), .12*cos(t), () => {
      const hem = Array.from({length: 4}, (_, i) => 'q8 ' + (-15+6*sin(i+4*t)) + ' 16 0').join(' ');
      shape(c, 'M-32 31 ' + hem + ' V-6 A32 32 0 0 0 -32 -6Z', body, ink);
      for (const i of [-1,1]) oval(c, i*8+5*cos(t), -10, 4,8,ink);
      oval(c, 4*cos(t), -1, 5,9,accent); edge(c, ink);
    });
  },
};

export const bloom: Print = {
  path: t => [.94*cos(t)*cos(5*t), .94*sin(t)*cos(5*t)],
  draw(c, t, { body, accent, ink }) {
    for (let j = 0; j < 3; j++) at(c, 0, 0, t*(j%2 ? -.4 : .4), () => {
      for (let i = 0; i < 8; i++) at(c, 0, 0, i*PI/4, () => {
        oval(c, 0, -19, 10, 24 + 3*sin(t+j), j%2 ? accent : body); edge(c,ink);
      });
    }, 1-j*.25);
    disc(c, 0,0,11,ink);
    rays(c, 8,9,4,accent);
  },
};
