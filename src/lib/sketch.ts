// Hand-drawn shapes, generated at build time with rough.js so the pages need no
// script to show them. Shapes come back as plain SVG path data tagged by role,
// and CSS decides the colours, which keeps them correct in both themes.
import rough from 'roughjs';

const gen = rough.generator();
const INK = '#000001';
const TONE = '#000002';

export interface SketchPath {
  d: string;
  kind: 'ink' | 'fill' | 'hatch';
  width: number;
}

export interface SketchOptions {
  seed: number;
  fill?: 'solid' | 'hachure';
  dashed?: boolean;
  weight?: number;
  wobble?: number;
}

function options(o: SketchOptions) {
  return {
    seed: o.seed,
    stroke: INK,
    strokeWidth: o.weight ?? 2,
    roughness: o.wobble ?? 1.1,
    bowing: 1.1,
    ...(o.fill ? { fill: TONE, fillStyle: o.fill, hachureGap: 6, fillWeight: 1.4 } : {}),
    ...(o.dashed ? { strokeLineDash: [7, 7] } : {}),
  };
}

function tag(drawable: Parameters<typeof gen.toPaths>[0]): SketchPath[] {
  return gen.toPaths(drawable).map((p) => ({
    d: p.d,
    kind: p.fill === TONE ? 'fill' : p.stroke === TONE ? 'hatch' : 'ink',
    width: p.strokeWidth,
  }));
}

type Point = [number, number];

export const rect = (x: number, y: number, w: number, h: number, o: SketchOptions) =>
  tag(gen.rectangle(x, y, w, h, options(o)));
export const curve = (points: Point[], o: SketchOptions) => tag(gen.curve(points, options(o)));
export const polyline = (points: Point[], o: SketchOptions) => tag(gen.linearPath(points, options(o)));
export const dot = (x: number, y: number, size: number, o: SketchOptions) =>
  tag(gen.circle(x, y, size, options({ ...o, fill: 'solid' })));
