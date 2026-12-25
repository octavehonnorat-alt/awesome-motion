import { createProgram, type GL, type Program, type UniformValue } from './gl';

/**
 * One hidden WebGL context for every small element on the page. Each element owns a plain 2D canvas and has
 * its picture copied in, so fifty buttons cost one context, and a button at rest costs nothing at all.
 */
class Shared {
  private static one: Shared | null = null;
  static use(): Shared | null {
    if (!Shared.one) {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
      if (!gl) return null;
      Shared.one = new Shared(canvas, gl);
    }
    Shared.one.users++;
    return Shared.one;
  }

  private users = 0;
  private readonly programs = new Map<string, Promise<Program | null>>();
  private readonly redraw = new Set<() => void>();
  private vao: WebGLVertexArrayObject;

  private constructor(private readonly canvas: HTMLCanvasElement, readonly gl: GL) {
    this.vao = gl.createVertexArray()!;
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
    canvas.addEventListener('webglcontextrestored', () => { this.programs.clear(); this.vao = gl.createVertexArray()!; for (const f of this.redraw) f(); });
  }

  program(vs: string, fs: string): Promise<Program | null> {
    let p = this.programs.get(fs);
    if (!p) this.programs.set(fs, (p = createProgram(this.gl, vs, fs).catch((e) => { if (this.gl.isContextLost()) return null; throw e; })));
    return p;
  }

  /** Draws one full-screen triangle with `program` and copies it into `into`. */
  paint(program: Program, uniforms: Record<string, UniformValue>, into: CanvasRenderingContext2D, textures: Record<string, WebGLTexture | null> = {}): boolean {
    const { gl, canvas } = this, w = into.canvas.width, h = into.canvas.height;
    if (gl.isContextLost()) return false;
    if (canvas.width < w) canvas.width = w;
    if (canvas.height < h) canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    program.use(uniforms);
    let u = 0;
    for (const k in textures) program.tex(k, u++, textures[k]);
    gl.bindVertexArray(this.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    into.clearRect(0, 0, w, h);
    into.drawImage(canvas, 0, canvas.height - h, w, h, 0, 0, w, h);
    return true;
  }

  onRestore(f: () => void): () => void { this.redraw.add(f); return () => this.redraw.delete(f); }

  release(): void {
    if (--this.users > 0) return;
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
    Shared.one = null;
  }
}
export { Shared as SharedGL };
