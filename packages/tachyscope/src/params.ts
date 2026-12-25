/**
 * Parameters as data. A piece declares one schema; its TypeScript options, its documentation table,
 * the dev panel and (later) the studio and exported code all come from that single object.
 */
interface Base { label: string; help: string }
export interface NumberParam extends Base { type: 'number'; default: number; min: number; max: number; step: number; unit?: string }
export interface ColorParam extends Base { type: 'color'; default: string }
export interface TextParam extends Base { type: 'text'; default: string }
export interface BooleanParam extends Base { type: 'boolean'; default: boolean }
export type Param = NumberParam | ColorParam | TextParam | BooleanParam;
export type Schema = Record<string, Param>;
type Widen<T> = T extends number ? number : T extends boolean ? boolean : string;
export type Values<S extends Schema> = { -readonly [K in keyof S]: Widen<S[K]['default']> };

export const defineParams = <const S extends Schema>(schema: S): S => schema;

/** Fills defaults and clamps numbers. Unknown keys are ignored; wrong types throw. */
export function resolveParams<S extends Schema>(schema: S, input: Partial<Values<S>> = {}): Values<S> {
  const out: Record<string, unknown> = {};
  for (const k in schema) {
    const p: Param = schema[k];
    const v = (input as Record<string, unknown>)[k];
    if (v === undefined) out[k] = p.default;
    else if (typeof v !== typeof p.default) throw new TypeError(`tachyscope: "${k}" should be a ${typeof p.default}, got ${typeof v}`);
    else out[k] = p.type === 'number' ? Math.min(p.max, Math.max(p.min, v as number)) : v;
  }
  return out as Values<S>;
}
