/** Thin WebGL 2 helpers. Nothing here hides the API; it only removes repetition. */
export type GL = WebGL2RenderingContext;
export type UniformValue = number | readonly number[] | Float32Array;

export interface Program {
  readonly handle: WebGLProgram;
  use(uniforms?: Record<string, UniformValue>): void;
  /** Bind a texture to a sampler uniform on the given unit. */
  tex(name: string, unit: number, texture: WebGLTexture | null): void;
}

const VERSION = '#version 300 es\n';
const PRECISION = 'precision highp float;\nprecision highp int;\nprecision highp sampler2D;\n';

/** Compiles without blocking: status is only read once the driver reports it is done. */
/** Compiles without blocking. `capture` names the varyings to record with transform feedback. */
export async function createProgram(gl: GL, vs: string, fs: string, capture?: string[]): Promise<Program> {
  const handle = gl.createProgram();
  const shaders = ([[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const).map(([type, src]) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, VERSION + PRECISION + src);
    gl.compileShader(s);
    gl.attachShader(handle, s);
    return s;
  });
  if (capture) gl.transformFeedbackVaryings(handle, capture, gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(handle);
  const par = gl.getExtension('KHR_parallel_shader_compile');
  if (par) while (!gl.isContextLost() && !gl.getProgramParameter(handle, par.COMPLETION_STATUS_KHR)) await new Promise((r) => setTimeout(r, 4));
  if (!gl.isContextLost() && !gl.getProgramParameter(handle, gl.LINK_STATUS)) {
    throw new Error(`tachyscope: ${shaders.map((s) => gl.getShaderInfoLog(s)).join('\n')}\n${gl.getProgramInfoLog(handle)}`);
  }
  for (const s of shaders) gl.deleteShader(s);
  const loc = new Map<string, WebGLUniformLocation | null>();
  const at = (n: string) => {
    if (!loc.has(n)) loc.set(n, gl.getUniformLocation(handle, n));
    return loc.get(n)!;
  };
  return {
    handle,
    use(u) {
      gl.useProgram(handle);
      if (u) for (const k in u) {
        const v = u[k];
        const l = at(k);
        if (!l) continue;
        if (typeof v === 'number') gl.uniform1f(l, v);
        else if (v.length === 2) gl.uniform2fv(l, v as Float32Array);
        else if (v.length === 3) gl.uniform3fv(l, v as Float32Array);
        else gl.uniform4fv(l, v as Float32Array); // four, or an array of vec4
      }
    },
    tex(name, unit, texture) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(at(name), unit);
    },
  };
}

export interface Target { fbo: WebGLFramebuffer; tex: WebGLTexture; w: number; h: number; dispose(): void }

export function createTexture(gl: GL, w: number, h: number, format: number, filter: number = gl.LINEAR): WebGLTexture {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texStorage2D(gl.TEXTURE_2D, 1, format, w, h);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return tex;
}

export function createTarget(gl: GL, w: number, h: number, format: number): Target {
  const tex = createTexture(gl, w, h, format);
  const fbo = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  return { fbo, tex, w, h, dispose() { gl.deleteFramebuffer(fbo); gl.deleteTexture(tex); } };
}

export interface MultisampleTarget { fbo: WebGLFramebuffer; w: number; h: number; dispose(): void }

export function createMultisample(gl: GL, w: number, h: number, format: number, samples: number): MultisampleTarget {
  const fbo = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  const rb = ([[format, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]] as const).map(([f, a]) => {
    const r = gl.createRenderbuffer()!;
    gl.bindRenderbuffer(gl.RENDERBUFFER, r);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, f, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, a, gl.RENDERBUFFER, r);
    return r;
  });
  return { fbo, w, h, dispose() { gl.deleteFramebuffer(fbo); for (const r of rb) gl.deleteRenderbuffer(r); } };
}

export interface Geometry { vao: WebGLVertexArrayObject; dispose(): void }
export interface Attribute { stride?: number; offset?: number; loc: number; size: number; data: ArrayBufferView | WebGLBuffer; divisor?: number; type?: number; normalized?: boolean }

/** Builds a vertex array. Pass a WebGLBuffer instead of data to share a buffer you own. */
export function createGeometry(gl: GL, attrs: Attribute[], index?: Uint16Array | Uint32Array): Geometry {
  const vao = gl.createVertexArray()!;
  const own: WebGLBuffer[] = [];
  gl.bindVertexArray(vao);
  for (const a of attrs) {
    let buf: WebGLBuffer;
    if (ArrayBuffer.isView(a.data)) {
      buf = gl.createBuffer()!;
      own.push(buf);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, a.data, gl.STATIC_DRAW);
    } else gl.bindBuffer(gl.ARRAY_BUFFER, (buf = a.data));
    gl.enableVertexAttribArray(a.loc);
    gl.vertexAttribPointer(a.loc, a.size, a.type ?? gl.FLOAT, a.normalized ?? false, a.stride ?? 0, a.offset ?? 0);
    if (a.divisor) gl.vertexAttribDivisor(a.loc, a.divisor);
  }
  if (index) {
    const buf = gl.createBuffer()!;
    own.push(buf);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
  }
  gl.bindVertexArray(null);
  return { vao, dispose() { gl.deleteVertexArray(vao); for (const b of own) gl.deleteBuffer(b); } };
}

/** Full-screen triangle; `uv` runs 0..1 with y up. */
export const FULLSCREEN = /* glsl */ `
out vec2 uv;
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); uv = p; gl_Position = vec4(p*2.-1., 0., 1.); }`;
