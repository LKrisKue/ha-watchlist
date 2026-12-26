import { css, html, nothing } from "lit";
import { summarize } from "../lib/chart.ts";
import type { Format } from "../lib/format.ts";
import { errorText, type TextKey, type Translate } from "./i18n.ts";
import type { ChartState, WatchlistStore } from "./store.ts";
import { RANGES, type Asset, type Range } from "./types.ts";

/** After this long without an answer the age of the price is pointed out */
const STALE_SECONDS = 2 * 3600;

export const partStyles = css`
  .change { display: inline-flex; align-items: center; gap: 4px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .change::before { content: ""; border: 5px solid transparent; }
  .change.up { color: var(--up); }
  .change.up::before { border-bottom: 7px solid; border-top: 0; }
  .change.down { color: var(--down); }
  .change.down::before { border-top: 7px solid; border-bottom: 0; }
  .change.flat { color: var(--flat); }
  .change.flat::before { display: none; }
  /* All nine fit side by side on a phone */
  .ranges { gap: 0; }
  .ranges button { flex: 1 1 0; min-width: 0; padding: 0; font-size: 0.875rem; }
  .figures { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: var(--sp-5); }
  .figures h3 { margin-bottom: var(--sp-2); }
  .figures dl > div { display: flex; justify-content: space-between; gap: var(--sp-3); padding: 6px 0; border-top: 1px solid var(--border); }
  .figures dt { color: var(--ink-soft); }
  .figures dd { text-align: right; font-variant-numeric: tabular-nums; }
  .figures dl > .span { display: block; }
  .span dl { display: contents; }
  .span .ends { display: flex; justify-content: space-between; gap: var(--sp-3); font-variant-numeric: tabular-nums; }
  .track { position: relative; height: 4px; margin: 8px 6px; border-radius: 2px; background: var(--surface-2); }
  .track i { position: absolute; top: -4px; width: 12px; height: 12px; margin-left: -6px; border: 2px solid var(--surface); border-radius: 50%; background: var(--ink); }
  .wait { display: grid; place-content: center; justify-items: center; gap: var(--sp-3); padding: 0 var(--sp-4); color: var(--ink-soft); text-align: center; }
`;

export const change = (value: number | null | undefined, format: Format) => {
  if (value === null || value === undefined) return html`<span class="soft">–</span>`;
  // What is shown as 0.00 % has no direction
  const trend = value >= 0.005 ? "up" : value <= -0.005 ? "down" : "flat";
  return html`<span class="change ${trend}">${format.change(trend === "flat" ? 0 : value)}</span>`;
};

export const rangeButtons = (current: Range, t: Translate, choose: (range: Range) => void) =>
  html`<div class="segments ranges" role="group" aria-label=${t("range.label")}>
    ${RANGES.map((r) => html`<button type="button" aria-pressed=${r === current} title=${t(`long.${r}`)} @click=${() => choose(r)}>${t(`range.${r}`)}</button>`)}
  </div>`;

/** Change within the shown range, from the same data as the line, so that number and colour always agree */
export const rangeChange = (asset: Asset, range: Range, { data }: ChartState): number | null | undefined =>
  data ? summarize(data.points, data.base).change : range === "1d" ? asset.quote?.change_day : null;

export const age = (asset: Asset, t: Translate, format: Format) => {
  const { quote, fetched } = asset;
  if (!quote) return nothing;
  if (fetched && Date.now() / 1000 - fetched > STALE_SECONDS) return html`<span class="error-text">${t("quote.stale", { time: format.moment(fetched) })}</span>`;
  return quote.time ? html`${t("quote.at", { time: format.moment(quote.time) })}` : nothing;
};

/** Chart, or why there is none (yet) */
export const chartOrState = (store: WatchlistStore, asset: Asset, range: Range, t: Translate, format: Format, height: number, mini = false) => {
  const { data, error, loading } = store.chart(asset.id, range);
  if (data)
    return html`<wl-price-chart .data=${data} .range=${range} .t=${t} .format=${format} .name=${asset.name} .height=${height} .mini=${mini}></wl-price-chart>`;
  return html`<div class="wait ${mini ? "small" : ""}" style="height:${height}px" role="status">
    <p>${loading ? t("common.loading") : errorText(error, t)}</p>
    ${loading || mini ? nothing : html`<button type="button" class="btn btn--small" @click=${() => store.retryChart(asset.id, range)}>${t("common.retry")}</button>`}
  </div>`;
};

const PERFORMANCE = ["change_day", "change_1w", "change_1m", "change_ytd", "change_1y"] as const;

/** Key figures; whatever the source does not have is left out */
export const figures = (store: WatchlistStore, asset: Asset, range: Range, t: Translate, format: Format) => {
  const q = asset.quote;
  if (!q) return nothing;
  const crypto = asset.kind === "crypto";
  const row = (key: TextKey, value: unknown, show: (v: number) => unknown = (v) => v) =>
    value === null || value === undefined || value === "" ? nothing : html`<div><dt>${t(key)}</dt><dd>${show(value as number)}</dd></div>`;
  const price = (v: number) => format.price(v, q.currency);
  const span = (key: TextKey, low?: number | null, high?: number | null) => {
    if (typeof low !== "number" || typeof high !== "number" || high <= low) return nothing;
    const at = Math.min(100, Math.max(0, ((q.price - low) / (high - low)) * 100));
    return html`<div class="span"><dt>${t(key)}</dt><dd><div class="track"><i style="left:${at}%"></i></div>
      <div class="ends"><span>${price(low)}</span><span>${price(high)}</span></div></dd></div>`;
  };
  const chart = store.chart(asset.id, range).data;
  const s = chart && summarize(chart.points, chart.base);
  return html`<div class="figures">
    <section>
      <h3>${t("info.figures")}</h3>
      <dl>
        ${span(crypto ? "info.day_crypto" : "info.day", q.day_low, q.day_high)}
        ${span("info.year", q.year_low, q.year_high)}
        ${row("info.market_cap", q.market_cap, (v) => format.big(v, q.currency))}
        ${row("info.rank", q.rank, (v) => `#${v}`)}
        ${row(crypto ? "info.volume_crypto" : "info.volume_etf", q.volume, (v) => format.big(v, crypto ? q.currency : undefined))}
        ${row("info.supply", q.supply, (v) => `${format.big(v)} ${asset.symbol}`)}
        ${row("info.max_supply", q.max_supply, (v) => `${format.big(v)} ${asset.symbol}`)}
        ${row("info.ath", q.ath, (v) => html`${price(v)}${q.ath_date ? html` <span class="soft">(${format.day(q.ath_date)})</span>` : nothing}`)}
        ${row("info.ath_change", q.ath_change, (v) => format.change(v))}
        ${row("info.dividends", q.dividends, price)}
        ${row("info.yield", q.dividend_yield, format.percent)}
        ${row("info.last_dividend", q.last_dividend, format.day)}
        ${row("info.exchange", q.exchange)}
        ${row("info.since", q.since, format.day)}
      </dl>
    </section>
    <section>
      <h3>${t("info.performance")}</h3>
      <dl>${PERFORMANCE.map((key) => row(crypto && key === "change_day" ? "info.change_day_crypto" : `info.${key}`, q[key], (v) => change(v, format)))}</dl>
      ${q.dividends ? html`<p class="soft small">${t("info.price_only")}</p>` : nothing}
    </section>
    ${s
      ? html`<section>
          <h3>${t("info.range", { range: t(`long.${range}`) })}</h3>
          <dl>${row("info.high", s.high, price)}${row("info.low", s.low, price)}${row("info.drawdown", s.drawdown, (v) => format.change(v))}</dl>
        </section>`
      : nothing}
  </div>`;
};
