import type { Point, Range } from "../shared/types.ts";

/** Round steps (1, 2, 2.5, 5 × 10ⁿ) inside the range, about `count` of them */
export function ticks(min: number, max: number, count = 4): { values: number[]; step: number } {
  const span = max - min;
  if (!(span > 0)) return { values: [min], step: Math.abs(min) || 1 };
  const raw = span / count;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((n) => n * power).find((n) => n >= raw * 0.999)!;
  const values: number[] = [];
  for (let i = Math.ceil(min / step - 1e-9); i * step <= max * (1 + 1e-12); i++) values.push(Number((i * step).toPrecision(12)));
  return { values, step };
}

/** Lowest and highest value with some air; a flat line gets a range, too */
export function bounds(values: number[]): [number, number] {
  let low = Infinity;
  let high = -Infinity;
  for (const v of values) {
    if (v < low) low = v;
    if (v > high) high = v;
  }
  const air = (high - low) * 0.06 || Math.abs(high) * 0.01 || 1;
  return [low - air, high + air];
}

export interface Summary {
  high: number;
  low: number;
  /** Change against the base in percent */
  change: number | null;
  /** Largest fall from a peak to a later low, in percent (≤ 0) */
  drawdown: number;
}

export function summarize(points: Point[], base: number): Summary {
  let high = -Infinity;
  let low = Infinity;
  let drawdown = 0;
  for (const [, price] of points) {
    high = Math.max(high, price);
    low = Math.min(low, price);
    drawdown = Math.min(drawdown, (price / high - 1) * 100);
  }
  const last = points.at(-1)?.[1];
  return { high, low, drawdown, change: base && last !== undefined ? (last / base - 1) * 100 : null };
}

/** Evenly spread positions whose labels differ */
export function labels(points: Point[], count: number, text: (seconds: number) => string): { index: number; text: string }[] {
  const result: { index: number; text: string }[] = [];
  for (let n = 0; n < count; n++) {
    const index = Math.round(((n + 0.5) / count) * (points.length - 1));
    const label = text(points[index][0]);
    if (result.at(-1)?.text !== label) result.push({ index, text: label });
  }
  return result;
}

/** Range that suits the labels: in January, "year to date" is only a few days long */
export function labelRange(points: Point[], range: Range): Range {
  if (range !== "ytd") return range;
  const days = (points.at(-1)![0] - points[0][0]) / 86400;
  return days <= 1.5 ? "1d" : days <= 10 ? "1w" : days <= 45 ? "1m" : range;
}
