import { LitElement, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { createTranslator, type TextKey, type Translate } from "../shared/i18n.ts";
import { WatchlistStore } from "../shared/store.ts";
import { RANGES, SIZES, type HomeAssistant } from "../shared/types.ts";
import type { CardConfig } from "./watchlist-card.ts";

const DEFAULTS = { range: "1m", size: "m", show_ranges: true, show_info: false } as const;

/** The card's settings in the dashboard editor */
export class WatchlistCardEditor extends LitElement {
  @state() private _hass?: HomeAssistant;
  @state() private config?: CardConfig;
  private store = new WatchlistStore();

  set hass(hass: HomeAssistant) {
    this._hass = hass;
    if (this.isConnected) this.store.connect(hass);
  }

  setConfig(config: CardConfig): void {
    this.config = config;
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

  private schema(t: Translate) {
    const known = this.store.data?.assets ?? [];
    // Assets that are gone stay visible, so that they can be taken out
    const gone = (this.config?.assets ?? []).filter((id) => !known.some((a) => a.id === id));
    const options = [...known.map((a) => ({ value: a.id, label: `${a.name} (${a.symbol})` })), ...gone.map((id) => ({ value: id, label: id }))];
    return [
      { name: "title", selector: { text: {} } },
      { name: "assets", selector: { select: { multiple: true, mode: "list", options } } },
      { name: "range", selector: { select: { mode: "dropdown", options: RANGES.map((r) => ({ value: r, label: t(`long.${r}`) })) } } },
      { name: "size", selector: { select: { mode: "dropdown", options: SIZES.map((s) => ({ value: s, label: t(`size.${s}`) })) } } },
      { name: "show_ranges", selector: { boolean: {} } },
      { name: "show_info", selector: { boolean: {} } },
    ];
  }

  private changed(e: CustomEvent<{ value: CardConfig }>): void {
    e.stopPropagation();
    const config = { ...e.detail.value };
    // Only what differs from the default ends up in the dashboard
    if (!config.title) delete config.title;
    if (!config.assets?.length) delete config.assets;
    for (const key of ["range", "size", "show_ranges", "show_info"] as const) if (config[key] === DEFAULTS[key]) delete config[key];
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  render() {
    if (!this.config || !this._hass) return nothing;
    const t = createTranslator(this._hass.locale?.language ?? this._hass.language ?? "de");
    return html`<ha-form .hass=${this._hass} .schema=${this.schema(t)} .data=${{ ...DEFAULTS, ...this.config }}
      .computeLabel=${(s: { name: string }) => t(`card.${s.name}` as TextKey)} @value-changed=${this.changed}></ha-form>`;
  }
}
