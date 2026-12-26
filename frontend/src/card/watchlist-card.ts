import { LitElement, css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { createFormat, type Format } from "../lib/format.ts";
import { createTranslator, errorText, type Translate } from "../shared/i18n.ts";
import { icon, mdiChartLine } from "../shared/icons.ts";
import { age, change, chartOrState, figures, partStyles, rangeButtons, rangeChange } from "../shared/parts.ts";
import { WatchlistStore } from "../shared/store.ts";
import { RANGES, SIZES, type Asset, type HomeAssistant, type Range, type Size } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { tokens } from "../styles/tokens.ts";

export interface CardConfig {
  type: string;
  title?: string;
  assets?: string[];
  range?: Range;
  size?: Size;
  show_ranges?: boolean;
  show_info?: boolean;
}

const HEIGHT: Record<Size, number> = { s: 120, m: 200, l: 320, xl: 460 };

/**
 * One chart on a dashboard; several assets can be switched in place.
 *
 *   type: custom:watchlist-card
 *   assets: [crypto_bitcoin, etf_eunl_de]   # optional, default all
 *   range: 1m                               # optional
 *   size: l                                 # optional: s, m, l, xl
 *   show_ranges: false                      # optional, default true
 *   show_info: true                         # optional, default false
 */
export class WatchlistCard extends LitElement {
  @state() private config?: CardConfig;
  @state() private range: Range = "1m";
  @state() private chosen = "";

  private store = new WatchlistStore();
  private _hass?: HomeAssistant;
  private language = "";
  private t: Translate = createTranslator("de");
  private format: Format = createFormat("de");

  static styles = [
    tokens,
    base,
    partStyles,
    css`
      :host { display: block; }
      ha-card { display: flex; flex-direction: column; gap: var(--sp-3); height: 100%; padding: var(--sp-4); }
      .chips { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
      .chip { flex: none; }
      .head { display: flex; align-items: flex-start; gap: var(--sp-3); }
      .head > div { flex: 1; min-width: 0; }
      .head .icon-btn { margin: -6px -6px 0 0; }
      .now { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 var(--sp-3); }
      .price { font-size: var(--fs-title); font-weight: 600; }
    `,
  ];

  setConfig(config: CardConfig): void {
    if (config.assets !== undefined && !Array.isArray(config.assets)) throw new Error("assets: list expected");
    if (config.range !== undefined && !RANGES.includes(config.range)) throw new Error(`range: ${RANGES.join(", ")}`);
    if (config.size !== undefined && !SIZES.includes(config.size)) throw new Error(`size: ${SIZES.join(", ")}`);
    if (config.range !== this.config?.range) this.range = config.range ?? "1m";
    this.config = config;
  }

  // Not reactive on purpose: Home Assistant sets it on every state change in the house
  set hass(hass: HomeAssistant) {
    this._hass = hass;
    const language = hass.locale?.language ?? hass.language ?? "de";
    if (language !== this.language) {
      this.language = language;
      this.t = createTranslator(language);
      this.format = createFormat(language);
      this.requestUpdate();
    }
    this.toggleAttribute("dark", !!hass.themes?.darkMode);
    if (this.isConnected) this.store.connect(hass);
  }

  getCardSize(): number {
    return this.config?.show_info ? 12 : 6;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  static getStubConfig(): Partial<CardConfig> {
    return {};
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("watchlist-card-editor");
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.store.attach(this);
    if (this._hass) this.store.connect(this._hass);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.store.detach(this);
    this.store.disconnect();
  }

  private openPanel(id: string): void {
    history.pushState(null, "", `/watchlist/${id}`);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }

  /** In the order of the configuration; without one, the whole list */
  private get assets(): Asset[] {
    const ids = this.config!.assets;
    if (!ids?.length) return this.store.data!.assets;
    return ids.map((id) => this.store.asset(id)).filter((a) => a !== undefined);
  }

  private body() {
    const { store, t, format, range } = this;
    if (store.fatal) return html`<p class="error-text">${errorText(store.fatal, t)}</p>`;
    if (!store.data) return html`<p class="soft" role="status">${t("common.loading")}</p>`;
    const { assets } = this;
    const asset = assets.find((a) => a.id === this.chosen) ?? assets[0];
    if (!asset) return html`<p class="soft">${t("empty.title")}</p>`;
    return html`
      ${assets.length > 1
        ? html`<div class="chips" role="group" aria-label=${t("card.choose")}>
            ${assets.map((a) => html`<button type="button" class="chip" title=${a.name} aria-pressed=${a === asset} @click=${() => (this.chosen = a.id)}>${a.symbol}</button>`)}
          </div>`
        : nothing}
      <div class="head">
        <div>
          <h3>${asset.name}</h3>
          <div class="now">
            <span class="price num">${asset.quote ? format.price(asset.quote.price, asset.quote.currency) : t("quote.none")}</span>
            ${change(rangeChange(asset, range, store.chart(asset.id, range)), format)}
            <span class="soft small">${t(`long.${range}`)}</span>
          </div>
        </div>
        <button type="button" class="icon-btn icon-btn--quiet" aria-label=${t("card.open")} title=${t("card.open")} @click=${() => this.openPanel(asset.id)}>${icon(mdiChartLine)}</button>
      </div>
      ${chartOrState(store, asset, range, t, format, HEIGHT[this.config!.size ?? "m"])}
      ${this.config!.show_ranges === false ? nothing : rangeButtons(range, t, (r) => (this.range = r))}
      ${this.config!.show_info ? figures(store, asset, range, t, format) : nothing}
      <p class="soft small">${age(asset, t, format)}</p>
    `;
  }

  render() {
    if (!this.config) return nothing;
    return html`<ha-card>${this.config.title ? html`<h2>${this.config.title}</h2>` : nothing}${this.body()}</ha-card>`;
  }
}
