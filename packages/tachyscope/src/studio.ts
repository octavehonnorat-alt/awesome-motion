/**
 * A photographer's studio, written as a function instead of a texture: every light is a rectangle in
 * direction space, so its blur for a given roughness is exact, costs no download and can be moved.
 */
export const STUDIO = /* glsl */ `
uniform vec4 uLook; // pointer x, y (-1..1), light level, unused
float softbox(vec3 r, vec3 c, vec3 u, vec2 h, float s){
  float k = dot(r, c);
  if (k < .02) return 0.;
  vec2 d = abs(vec2(dot(r, u), dot(r, cross(c, u)))/k) - h;
  vec2 e = smoothstep(vec2(s), vec2(-s), d);
  vec2 n = h/(h + .45*s);
  return e.x*e.y*n.x*n.y;
}
vec3 studio(vec3 r, float rough){
  r = normalize(r + vec3(-uLook.x*.10, uLook.y*.07, 0.));
  float s = .025 + rough*.85;
  vec3 X = vec3(1, 0, 0);
  vec3 l = mix(vec3(.050, .026, .026), vec3(.085, .088, .105), smoothstep(-.7, .8, r.y));
  l += vec3(8.6, 7.7, 6.6)*softbox(r, vec3(-.527, .553, .645), normalize(vec3(.774, 0., .633)), vec2(.36, .27), s);
  l += vec3(6.2, 6.9, 7.8)*softbox(r, vec3(.6209, .0994, .7776), normalize(vec3(.781, 0., -.624)), vec2(.075, .95), s);
  l += vec3(3.0, 3.2, 3.5)*softbox(r, vec3(-.2392, -.0498, .9697), normalize(vec3(.971, 0., .2395)), vec2(.035, .75), s);
  l += vec3(4.6, 4.2, 4.0)*softbox(r, vec3(.9156, .199, .3484), normalize(vec3(.3556, 0., -.9346)), vec2(.25, .8), s);
  l += vec3(2.4, 1.3, 1.1)*softbox(r, vec3(.0995, -.7463, .6582), X, vec2(.8, .12), s);
  return l*uLook.z;
}
vec3 fresnel(vec3 f0, float c){ return f0 + (1. - f0)*pow(1. - clamp(c, 0., 1.), 5.); }`;

/** Film curve, sRGB encoding and a dither, for pieces that write straight to the screen. */
export const TONE = /* glsl */ `
vec3 film(vec3 x){ x = mix(x, vec3(dot(x, vec3(.2126,.7152,.0722))), .03); return clamp((x*(2.51*x + .03))/(x*(2.43*x + .59) + .14), 0., 1.); }
vec3 enc(vec3 c){ return mix(c*12.92, 1.055*pow(max(c, vec3(1e-5)), vec3(1./2.4)) - .055, step(.0031308, c)); }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(.06711056, .00583715)))); }
`;
