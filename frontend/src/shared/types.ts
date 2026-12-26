export const RANGES = ["1d", "1w", "1m", "3m", "6m", "ytd", "1y", "5y", "max"] as const;
export type Range = (typeof RANGES)[number];
export const SIZES = ["s", "m", "l", "xl"] as const;
export type Size = (typeof SIZES)[number];
export interface View {
  overview: Size;
  detail: Size;
  /** By name, or as arranged by the user */
  order: "manual" | "name";
}
export type Kind = "crypto" | "etf";

/** Values that a source does not have are null or missing */
export interface Quote {
  price: number;
  currency: string;
  /** Unix seconds, like all times */
  time?: number | null;
  change_day?: number | null;
  change_1w?: number | null;
  change_1m?: number | null;
  change_ytd?: number | null;
  change_1y?: number | null;
  day_high?: number | null;
  day_low?: number | null;
  volume?: number | null;
  // ETFs
  year_high?: number | null;
  year_low?: number | null;
  exchange?: string | null;
  since?: number | null;
  dividends?: number | null;
  dividend_yield?: number | null;
  last_dividend?: number | null;
  // Crypto
  market_cap?: number | null;
  rank?: number | null;
  supply?: number | null;
  max_supply?: number | null;
  ath?: number | null;
  ath_change?: number | null;
  ath_date?: number | null;
}

export interface Asset {
  id: string;
  kind: Kind;
  ref: string;
  symbol: string;
  name: string;
  quote: Quote | null;
  /** When the source last answered */
  fetched: number | null;
}

export interface Snapshot {
  assets: Asset[];
  currency: string;
  view: View;
  can_edit: boolean;
}

export type Point = [time: number, price: number];

export interface ChartData {
  points: Point[];
  /** What changes are measured against, e.g. the previous close */
  base: number;
  currency: string;
}

export interface SearchResult {
  ref: string;
  symbol: string;
  name: string;
  detail: string;
}

export interface HomeAssistant {
  language?: string;
  locale?: { language?: string };
  themes?: { darkMode?: boolean };
  connection: {
    subscribeMessage<T>(callback: (event: T) => void, message: Record<string, unknown>): Promise<() => void>;
  };
  callWS<T>(message: Record<string, unknown>): Promise<T>;
}

export interface Route {
  path: string;
}

export interface PanelInfo {
  url_path: string;
}
