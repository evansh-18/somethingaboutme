export type Segment =
  | { kind: "rest"; section: number; units: number }
  | { kind: "gap"; section: number; after: number; units: number }
  | { kind: "beat"; section: number; beat: number; units: number }
  | { kind: "morph"; from: number; to: number; units: number };

export type Placed = { seg: Segment; start: number; end: number };

export type ScrollMap = {
  placed: Placed[];
  total: number;
  restAt: number[];
  beatAt: number[][];
};

export function smoothstep(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

/** Fade in, hold, fade out. Beats leave before the next one arrives. */
export function beatEnvelope(t: number) {
  if (t < 0.2) return smoothstep(t / 0.2);
  if (t > 0.78) return 1 - smoothstep((t - 0.78) / 0.22);
  return 1;
}

export function buildScroll(beatCounts: number[]): ScrollMap {
  const placed: Placed[] = [];
  const restAt: number[] = [];
  const beatAt: number[][] = beatCounts.map(() => []);
  let cursor = 0;

  const push = (seg: Segment) => {
    const start = cursor;
    cursor += seg.units;
    placed.push({ seg, start, end: cursor });
  };

  beatCounts.forEach((count, i) => {
    const last = i === beatCounts.length - 1;
    restAt[i] = cursor;
    const restUnits = i === 0 ? 1.08 : last ? 1.45 : count > 0 ? 0.82 : 1.32;
    push({ kind: "rest", section: i, units: restUnits });
    for (let b = 0; b < count; b++) {
      if (b > 0) push({ kind: "gap", section: i, after: b - 1, units: 0.22 });
      push({ kind: "beat", section: i, beat: b, units: 1.05 });
    }
    if (!last) push({ kind: "morph", from: i, to: i + 1, units: 1.4 });
  });

  for (const p of placed) {
    if (p.seg.kind === "beat") {
      beatAt[p.seg.section][p.seg.beat] = (p.start + p.end) / 2;
    }
  }

  return { placed, total: cursor, restAt, beatAt };
}

export function locate(unit: number, map: ScrollMap) {
  const last = map.placed[map.placed.length - 1];
  const u = Math.min(Math.max(unit, 0), last.end);
  for (let i = 0; i < map.placed.length; i++) {
    const p = map.placed[i];
    const end = i === map.placed.length - 1;
    if (u < p.end || end) {
      const span = p.end - p.start || 1;
      const t = Math.min(1, Math.max(0, (u - p.start) / span));
      return { seg: p.seg, t };
    }
  }
  return { seg: last.seg, t: 1 };
}
