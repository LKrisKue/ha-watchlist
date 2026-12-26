import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { createFormat, type Format } from "../lib/format.ts";
import { createTranslator, errorText, type Translate } from "../shared/i18n.ts";
import { icon, mdiArrowLeft, mdiChartLine, mdiCog, mdiDelete, mdiPlus } from "../shared/icons.ts";
import { age, change, chartOrState, figures, partStyles, rangeButtons, rangeChange } from "../shared/parts.ts";
import { WatchlistStore } from "../shared/store.ts";
import { RANGES, SIZES, type Asset, type HomeAssistant, type Kind, type PanelInfo, type Range, type Route, type Size } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { tokens } from "../styles/tokens.ts";
import type { WatchlistSheet } from "./sheet.ts";
import type { SortList } from "./sort-list.ts";

/** Height of the charts and, in the overview, the least width of a tile in px */
const OVERVIEW: Record<Size, [height: number, width: number]> = { s: [56, 240], m: [88, 320], l: [160, 440], xl: [260, 640] };
const DETAIL: Record<Size, [wide: number, narrow: number]> = { s: [220, 180], m: [340, 260], l: [480, 360], xl: [640, 460] };

const REMEMBERED = "watchlist-range";

const remembered = (): Range => {
  try {
    const range = localStorage.getItem(REMEMBERED) as Range;
    if (RANGES.includes(range)) return range;
  } catch {
    // Storage may be blocked; the default is fine
  }
  return "1m";
};

/** The "Watchlist" panel in the sidebar: overview, and /watchlist/<id> for a single asset. */
export class WatchlistPanel extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: Boolean }) narrow = false;
  @property({ attribute: false }) route?: Route;
  @property({ attribute: false }) panel?: PanelInfo;
  @state() private localId = "";
  @state() private range = remembered();
  @state() private filter: Kind | "all" = "all";
  @state() private adding = false;
  @state() private removing = false;
  @state() private settings = false;
  @state() private error = "";

  private store = new WatchlistStore();
  private language = "";
  private t: Translate = createTranslator("de");
  private format: Format = createFormat("de");

  static styles = [
    tokens,
    base,
    partStyles,
    css`
      :host { display: block; min-height: 100%; background: var(--bg); }
      .topbar {
        position: sticky;
        top: 0;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: var(--sp-3);
        min-height: 56px;
        padding: var(--sp-2) var(--sp-4);
        background: var(--app-header-background-color, var(--surface));
        color: var(--app-header-text-color, var(--ink));
        border-bottom: 1px solid var(--border);
      }
      .topbar ha-menu-button:not(:defined) { display: none; }
      .topbar h1 { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 22px; }
      .add { border-color: var(--ink); background: var(--ink); color: var(--surface); }
      main { max-width: 1200px; margin: 0 auto; padding: var(--sp-4) var(--sp-4) var(--sp-7); }
      .controls { display: flex; flex-wrap: wrap; gap: var(--sp-3); }
      .controls .ranges { flex: 1 1 340px; min-width: 0; }
      .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--tile)), 1fr)); gap: var(--sp-4); }
      /* Charts of a row line up at the bottom, however many lines the names take */
      .tile { justify-content: space-between; gap: var(--sp-3); width: 100%; height: 100%; padding: var(--sp-4); border: 0; text-align: left; cursor: pointer; }
      .tile:hover { box-shadow: 0 0 0 1px var(--border-strong); }
      .tile .top { display: flex; justify-content: space-between; gap: var(--sp-3); }
      .tile .top > span { min-width: 0; }
      .tile .name { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; font-weight: 600; line-height: 1.3; }
      .tile .right { flex: none; display: grid; justify-items: end; align-content: start; }
      .tile .price { font-size: var(--fs-large); font-weight: 600; line-height: 1.3; }
      .now { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 var(--sp-3); }
      .now .price { font-size: var(--fs-hero); font-weight: 600; line-height: 1.2; }
      .now .age { flex-basis: 100%; }
      .edit { display: flex; justify-content: flex-end; }
      .message { display: grid; justify-items: center; align-content: center; gap: var(--sp-4); min-height: 60vh; text-align: center; }
      .message > svg { width: 48px; height: 48px; color: var(--ink-soft); }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.store.attach(this);
    if (this.hass) this.store.connect(this.hass);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.store.detach(this);
    this.store.disconnect();
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    if (!changed.has("hass") || !this.hass) return;
    const language = this.hass.locale?.language ?? this.hass.language ?? "de";
    if (language !== this.language) {
      this.language = language;
      this.t = createTranslator(language);
      this.format = createFormat(language);
    }
    this.toggleAttribute("dark", !!this.hass.themes?.darkMode);
    if (this.isConnected) this.store.connect(this.hass);
  }

  private get selected(): string {
    return this.route ? (this.route.path.split("/").filter(Boolean)[0] ?? "") : this.localId;
  }

  private open(id = ""): void {
    this.localId = id;
    this.error = "";
    if (this.route && this.panel) {
      history.pushState(null, "", `/${this.panel.url_path}${id && `/${id}`}`);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }
    window.scrollTo(0, 0);
  }

  private setRange = (range: Range): void => {
    this.range = range;
    try {
      localStorage.setItem(REMEMBERED, range);
    } catch {
      // Only a convenience
    }
  };

  private async attempt(action: () => Promise<unknown>): Promise<boolean> {
    this.error = "";
    try {
      await action();
      return true;
    } catch (e) {
      this.error = errorText(e, this.t);
      return false;
    }
  }

  private tile(asset: Asset) {
    const { store, t, format, range } = this;
    return html`<li><button type="button" class="card tile" @click=${() => this.open(asset.id)}>
      <span class="top">
        <span><span class="name">${asset.name}</span><span class="soft small">${asset.symbol}</span></span>
        <span class="right">
          <span class="price num">${asset.quote ? format.price(asset.quote.price, asset.quote.currency) : t("quote.none")}</span>
          ${change(rangeChange(asset, range, store.chart(asset.id, range)), format)}
        </span>
      </span>
      ${chartOrState(store, asset, range, t, format, OVERVIEW[store.data!.view.overview][0], true)}
    </button></li>`;
  }

  private overview(assets: Asset[]) {
    const { t } = this;
    const mixed = new Set(assets.map((a) => a.kind)).size > 1;
    const filter = mixed ? this.filter : "all";
    return html`<div class="stack">
      <div class="controls">
        ${rangeButtons(this.range, t, this.setRange)}
        ${mixed
          ? html`<div class="segments" role="group" aria-label=${t("filter.label")}>
              ${(["all", "crypto", "etf"] as const).map((k) => html`<button type="button" aria-pressed=${k === filter} @click=${() => (this.filter = k)}>${t(`filter.${k}`)}</button>`)}
            </div>`
          : nothing}
      </div>
      <ul class="grid" style="--tile:${OVERVIEW[this.store.data!.view.overview][1]}px">${assets.filter((a) => filter === "all" || a.kind === filter).map((a) => this.tile(a))}</ul>
    </div>`;
  }

  private detail(asset: Asset) {
    const { store, t, format, range } = this;
    return html`<div class="stack">
      <section class="card">
        <div class="now">
          <span class="price num">${asset.quote ? format.price(asset.quote.price, asset.quote.currency) : t("quote.none")}</span>
          ${change(rangeChange(asset, range, store.chart(asset.id, range)), format)}
          <span class="soft">${t(`long.${range}`)}</span>
          <span class="soft small age">${asset.symbol} · ${age(asset, t, format)}</span>
        </div>
        ${chartOrState(store, asset, range, t, format, DETAIL[store.data!.view.detail][this.narrow ? 1 : 0])}
        ${rangeButtons(range, t, this.setRange)}
      </section>
      <section class="card">${figures(store, asset, range, t, format)}<p class="soft small">${t(`source.${asset.kind}`)}</p></section>
      ${store.data!.can_edit
        ? html`<div class="edit">
            <button type="button" class="btn btn--small" @click=${() => (this.removing = true)}>${icon(mdiDelete)}${t("edit.remove")}</button>
          </div>`
        : nothing}
      ${this.error ? html`<p class="error-text" role="alert">${this.error}</p>` : nothing}
    </div>`;
  }

  private empty() {
    const { t } = this;
    return html`<div class="message">${icon(mdiChartLine)}<h1>${t("empty.title")}</h1>
      <p class="soft">${this.store.data!.can_edit ? t("empty.text") : t("empty.admin")}</p>
      ${this.store.data!.can_edit ? html`<button type="button" class="btn btn--primary" @click=${() => (this.adding = true)}>${icon(mdiPlus)}${t("add.title")}</button>` : nothing}
    </div>`;
  }

  private order() {
    const { t, store } = this;
    const { view, assets } = store.data!;
    return html`<div class="group"><span class="label" id="order">${t("settings.order")}</span>
      <div class="segments" role="group" aria-labelledby="order">
        ${(["manual", "name"] as const).map((o) => html`<button type="button" aria-pressed=${o === view.order} @click=${() => this.attempt(() => store.setView({ order: o }))}>${t(`settings.${o}`)}</button>`)}
      </div>
      ${view.order === "manual" && assets.length > 1
        ? html`<wl-sort-list .assets=${assets} .t=${t} @sorted=${async (e: CustomEvent<string[]>) => {
            const list = e.target as SortList;
            if (!(await this.attempt(() => store.sort(e.detail)))) list.reset();
          }}></wl-sort-list>`
        : nothing}
    </div>`;
  }

  private sizes(key: "overview" | "detail") {
    const { t, store } = this;
    return html`<div class="group"><span class="label" id=${key}>${t(`settings.${key}`)}</span>
      <div class="segments" role="group" aria-labelledby=${key}>
        ${SIZES.map((s) => html`<button type="button" aria-pressed=${s === store.data!.view[key]} @click=${() => this.attempt(() => store.setView({ [key]: s }))}>${t(`size.${s}`)}</button>`)}
      </div></div>`;
  }

  private sheets(asset?: Asset) {
    const { t, store } = this;
    if (this.adding)
      return html`<wl-sheet .heading=${t("add.title")} .closeLabel=${t("common.close")} @closed=${() => (this.adding = false)}>
        <wl-add-form .store=${store} .t=${t}></wl-add-form>
      </wl-sheet>`;
    if (this.settings)
      return html`<wl-sheet .heading=${t("settings.title")} .closeLabel=${t("common.close")} @closed=${() => (this.settings = false)}>
        ${this.order()}${this.sizes("overview")}${this.sizes("detail")}
        ${this.error ? html`<p class="error-text" role="alert">${this.error}</p>` : nothing}
        <p class="soft small">${t("settings.note")}</p>
      </wl-sheet>`;
    if (!this.removing || !asset) return nothing;
    const close = () => this.renderRoot.querySelector<WatchlistSheet>("wl-sheet")?.close();
    return html`<wl-sheet .heading=${t("edit.remove_title", { name: asset.name })} .closeLabel=${t("common.close")} @closed=${() => (this.removing = false)}>
      <p>${t("edit.remove_text")}</p>
      <div class="btn-row">
        <button type="button" class="btn btn--danger" @click=${async () => {
          const done = await this.attempt(() => store.remove(asset.id));
          close();
          this.removing = false;
          if (done) this.open();
        }}>${t("edit.remove_ok")}</button>
        <button type="button" class="btn" @click=${close}>${t("common.cancel")}</button>
      </div>
    </wl-sheet>`;
  }

  render() {
    const { store, t } = this;
    const { data } = store;
    const asset = store.asset(this.selected);
    return html`
      <div class="topbar">
        ${asset
          ? html`<button type="button" class="icon-btn icon-btn--quiet" aria-label=${t("common.back")} @click=${() => this.open()}>${icon(mdiArrowLeft)}</button>`
          : this.narrow
            ? html`<ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>`
            : nothing}
        <h1>${asset?.name ?? "Watchlist"}</h1>
        ${data?.can_edit
          ? html`<button type="button" class="icon-btn icon-btn--quiet" aria-label=${t("settings.title")} title=${t("settings.title")} @click=${() => { this.error = ""; this.settings = true; }}>${icon(mdiCog)}</button>`
          : nothing}
        ${data?.can_edit && !asset
          ? html`<button type="button" class="icon-btn add" aria-label=${t("add.title")} @click=${() => (this.adding = true)}>${icon(mdiPlus)}</button>`
          : nothing}
      </div>
      <main>
        ${store.fatal
          ? html`<div class="message"><p>${errorText(store.fatal, t)}</p><button type="button" class="btn" @click=${() => location.reload()}>${t("common.retry")}</button></div>`
          : !data
            ? html`<div class="message" role="status">${t("common.loading")}</div>`
            : asset
              ? this.detail(asset)
              : data.assets.length
                ? this.overview(data.assets)
                : this.empty()}
      </main>
      ${this.sheets(asset)}
    `;
  }
}
