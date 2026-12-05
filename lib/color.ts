export type RGB = [number, number, number];

export type Gradient = {
  tl: RGB;
  tr: RGB;
  bl: RGB;
  br: RGB;
};

type Lab = [number, number, number];

export function rgb([r, g, b]: RGB) {
  return `rgb(${r} ${g} ${b})`;
}

export function parseHex(hex: string): RGB {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function srgbToLinear(channel: number) {
  const x = channel / 255;
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(channel: number) {
  const x = channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;
  return Math.round(Math.min(1, Math.max(0, x)) * 255);
}

/** Björn Ottosson's OKLab. Mixing here keeps blue→orange from passing through grey. */
function rgbToOklab([r, g, b]: RGB): Lab {
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function oklabToRgb([L, a, b]: Lab): RGB {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;
  return [
    linearToSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

export function mixOklab(a: RGB, b: RGB, t: number): RGB {
  const x = Math.min(1, Math.max(0, t));
  const [l1, a1, b1] = rgbToOklab(a);
  const [l2, a2, b2] = rgbToOklab(b);
  return oklabToRgb([l1 + (l2 - l1) * x, a1 + (a2 - a1) * x, b1 + (b2 - b1) * x]);
}

export function mixGradient(a: Gradient, b: Gradient, t: number): Gradient {
  return {
    tl: mixOklab(a.tl, b.tl, t),
    tr: mixOklab(a.tr, b.tr, t),
    bl: mixOklab(a.bl, b.bl, t),
    br: mixOklab(a.br, b.br, t),
  };
}

export function mixHex(a: string, b: string, t: number) {
  return rgb(mixOklab(parseHex(a), parseHex(b), t));
}

export function paint(el: HTMLElement, g: Gradient) {
  el.style.setProperty("--tl", rgb(g.tl));
  el.style.setProperty("--tr", rgb(g.tr));
  el.style.setProperty("--bl", rgb(g.bl));
  el.style.setProperty("--br", rgb(g.br));
}

export function vertical(top: RGB, bottom: RGB): Gradient {
  return { tl: top, tr: top, bl: bottom, br: bottom };
}
