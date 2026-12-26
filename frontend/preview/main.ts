/* Panel and card without Home Assistant, with invented data. ?empty, ?guest, ?dark, ?card, ?fail */
import "../src/panel/index.ts";
import "../src/card/index.ts";
import type { Asset, HomeAssistant, Point, Range, Snapshot } from "../src/shared/types.ts";

const query = new URLSearchParams(location.search);
const now = Math.floor(Date.now() / 1000);
const DAY = 86400;
const SPAN: Record<Range, [number, number]> = { "1d": [1, 160], "1w": [7, 200], "1m": [30, 240], "3m": [90, 90], "6m": [180, 180], ytd: [355, 355], "1y": [365, 365], "5y": [1825, 260], max: [4000, 130] };
const walk = (seed: number, count: number, end: number, sway: number): number[] => {
  let s = seed;
  const list = [end];
  while (list.length < count) list.push(list.at(-1)! * (1 + (((s = (s * 16807) % 2147483647) / 2147483647) - 0.5 - 0.02 * (seed % 3)) * sway));
  return list.reverse();
};
const asset = (id: string, kind: "crypto" | "etf", symbol: string, name: string, price: number, day: number, more: object): Asset => ({
  id, kind, ref: id, symbol, name, fetched: now - 60,
  quote: { price, currency: "EUR", time: now - 300, change_day: day, change_1w: 4.71, change_1m: -18.74, change_1y: 12.3, day_high: price * 1.02, day_low: price * 0.99, volume: 17923052154, ...more },
});
const crypto = { market_cap: 927596637089, rank: 1, supply: 20124390, max_supply: 21000000, ath: 107662, ath_change: -57.19, ath_date: 1759748262 };
const fund = { volume: 176362, year_high: 168, year_low: 107, exchange: "XETRA", since: 1253862000, change_ytd: 14.2 };
const assets = query.has("empty") ? [] : [
  asset("crypto_bitcoin", "crypto", "BTC", "Beispielcoin", 46093, -0.47, crypto),
  asset("etf_eunl_de", "etf", "WRLD.DE", "Beispiel Core World UCITS ETF USD (Acc)", 131.24, 0.74, fund),
  asset("crypto_eth", "crypto", "MUST", "Mustercoin", 1471.95, 0, { ...crypto, rank: 2, max_supply: null }),
  asset("etf_vwrl_as", "etf", "ALLW.AS", "Muster All-World UCITS ETF Distributing", 164.98, 0.63, { ...fund, dividends: 2.2162, dividend_yield: 1.34, last_dividend: 1797494400, exchange: "Amsterdam" }),
  asset("crypto_tiny", "crypto", "TINY", "Tinycoin", 0.00001234, 12.4, { ...crypto, rank: 812 }),
];
let view: Snapshot["view"] = { overview: "m", detail: "m", order: "manual" };
const snapshot = (): Snapshot => ({ assets: view.order === "name" ? [...assets].sort((a, b) => a.name.localeCompare(b.name)) : [...assets], currency: "EUR", view, can_edit: !query.has("guest") });
let send: (event: Snapshot) => void = () => {};
const views = new Set<(event: Snapshot) => void>();
send = (e) => views.forEach((v) => v(e));

const hass = {
  language: query.get("lang") ?? "de",
  themes: { darkMode: query.has("dark") },
  connection: {
    subscribeMessage: async (callback: (e: Snapshot) => void) => {
      views.add(callback);
      setTimeout(() => callback(snapshot()));
      return () => views.delete(callback);
    },
  },
  callWS: async (msg: Record<string, unknown>) => {
    await new Promise((done) => setTimeout(done, 80));
    if (msg.type === "watchlist/chart") {
      const i = assets.findIndex((a) => a.id === msg.asset_id);
      if (query.has("fail") && i === 0) throw { code: "rate_limit" };
      const range = msg.range as Range;
      const [days, count] = SPAN[range];
      const prices = walk(i * 7919 + days, count, assets[i].quote!.price, 0.03 * Math.sqrt(days / count) + 0.004);
      const points = prices.map((p, n): Point => [now - Math.round(days * DAY * (1 - n / (count - 1))), p]);
      return { points, base: points[0][1], currency: "EUR" };
    }
    if (msg.type === "watchlist/search") return [
      { ref: "etf_eunl_de", symbol: "WRLD.DE", name: "Beispiel Core World UCITS ETF USD (Acc)", detail: "XETRA" },
      { ref: "neu", symbol: "WRLD.AS", name: "Beispiel Core World UCITS ETF USD (Acc)", detail: "Amsterdam" },
    ];
    if (msg.type === "watchlist/add") assets.push(asset(String(msg.ref), "etf", String(msg.symbol), String(msg.name), 50, 1, fund));
    if (msg.type === "watchlist/remove") assets.splice(assets.findIndex((a) => a.id === msg.asset_id), 1);
    if (msg.type === "watchlist/sort") assets.sort((a, b) => (msg.order as string[]).indexOf(a.id) - (msg.order as string[]).indexOf(b.id));
    if (msg.type === "watchlist/view") view = { ...view, ...msg };
    send(snapshot());
    return null;
  },
} as unknown as HomeAssistant;

if (query.has("card")) {
  customElements.define("ha-card", class extends HTMLElement {});
  document.body.insertAdjacentHTML("beforeend", "<style>ha-card{display:block;border-radius:12px;background:var(--card-background-color)}watchlist-card{max-width:440px;margin:16px}</style>");
  for (const config of [{}, { title: "Meine ETFs", assets: ["etf_vwrl_as"], size: "l", range: "1y", show_info: true, show_ranges: false }]) {
    const card = Object.assign(document.createElement("watchlist-card"), { hass }) as HTMLElement & { setConfig(c: object): void };
    card.setConfig({ type: "custom:watchlist-card", ...config });
    document.body.append(card);
  }
} else {
  const panel = Object.assign(document.createElement("watchlist-panel"), { hass, narrow: innerWidth < 870 });
  document.body.append(panel);
}
