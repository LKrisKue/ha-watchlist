import type { Range } from "../shared/types.ts";

export interface Format {
  price(value: number, currency: string): string;
  /** Signed, e.g. "+1,25 %" */
  change(percent: number): string;
  percent(percent: number): string;
  /** "927,6 Mrd." */
  big(value: number, currency?: string): string;
  axis(value: number, step: number): string;
  day(seconds: number): string;
  moment(seconds: number): string;
  /** Label below the chart */
  tick(seconds: number, range: Range): string;
  /** Time of a single value */
  at(seconds: number, range: Range): string;
}

/** Two decimals, more for coins worth less than a unit */
export const decimals = (value: number): number => {
  const size = Math.abs(value);
  return size >= 1 || size === 0 ? 2 : Math.min(10, 3 - Math.floor(Math.log10(size)));
};

const INTRADAY: readonly Range[] = ["1d", "1w", "1m"];

export function createFormat(language: string): Format {
  const cache = new Map<string, Intl.NumberFormat>();
  const numbers = (options: Intl.NumberFormatOptions): Intl.NumberFormat => {
    const key = JSON.stringify(options);
    let format = cache.get(key);
    if (!format) cache.set(key, (format = new Intl.NumberFormat(language, options)));
    return format;
  };
  const dates = (options: Intl.DateTimeFormatOptions) => {
    const format = new Intl.DateTimeFormat(language, options);
    return (seconds: number) => format.format(seconds * 1000);
  };
  const time = dates({ hour: "2-digit", minute: "2-digit" });
  const weekday = dates({ weekday: "short", day: "numeric" });
  const dayMonth = dates({ day: "numeric", month: "short" });
  const monthYear = dates({ month: "short", year: "2-digit" });
  const year = dates({ year: "numeric" });
  const day = dates({ day: "2-digit", month: "2-digit", year: "numeric" });
  const moment = dates({ day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

  return {
    price: (value, currency) => {
      const digits = decimals(value);
      const options: Intl.NumberFormatOptions = { minimumFractionDigits: digits, maximumFractionDigits: digits };
      return currency
        ? numbers({ style: "currency", currency, ...options }).format(value)
        : numbers(options).format(value);
    },
    change: (value) =>
      numbers({ style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: "exceptZero" }).format(value / 100),
    percent: (value) => numbers({ style: "percent", maximumFractionDigits: 2 }).format(value / 100),
    big: (value, currency) =>
      numbers({ notation: "compact", maximumFractionDigits: 1, ...(currency ? { style: "currency", currency } : {}) }).format(value),
    axis: (value, step) => {
      // As many decimals as the step has: 2.5 → 1, 0.00002 → 5
      let digits = 0;
      while (digits < 10 && Math.abs(step * 10 ** digits - Math.round(step * 10 ** digits)) > 1e-6) digits++;
      return numbers({ minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
    },
    day,
    moment,
    tick: (seconds, range) => {
      if (range === "1d") return time(seconds);
      if (range === "1w") return weekday(seconds);
      if (range === "max") return year(seconds);
      return range === "5y" || range === "1y" ? monthYear(seconds) : dayMonth(seconds);
    },
    at: (seconds, range) => (INTRADAY.includes(range) ? moment(seconds) : day(seconds)),
  };
}
