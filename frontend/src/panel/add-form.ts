import { LitElement, css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { errorText, type Translate } from "../shared/i18n.ts";
import { icon, mdiPlus } from "../shared/icons.ts";
import type { WatchlistStore } from "../shared/store.ts";
import type { Kind, SearchResult } from "../shared/types.ts";
import { base } from "../styles/base.ts";

/** Search and add; stays open so that several can be added in a row */
export class AddForm extends LitElement {
  @property({ attribute: false }) store!: WatchlistStore;
  @property({ attribute: false }) t!: Translate;
  @state() private kind: Kind = "crypto";
  @state() private results?: SearchResult[];
  @state() private busy = false;
  /** `ref` that is being added */
  @state() private adding?: string;
  @state() private error = "";

  private query = "";
  private search = 0;

  static styles = [
    base,
    css`
      :host { display: flex; flex-direction: column; gap: var(--sp-4); }
      form { display: flex; gap: var(--sp-2); }
      li { display: flex; align-items: center; gap: var(--sp-3); padding: var(--sp-2) 0; border-top: 1px solid var(--border); }
      li > div { flex: 1; min-width: 0; }
      li p { overflow-wrap: anywhere; }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.store.attach(this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.store.detach(this);
  }

  private async run(): Promise<void> {
    const query = this.query.trim();
    if (query.length < 2) return;
    const id = ++this.search;
    this.busy = true;
    this.error = "";
    try {
      const results = await this.store.search(this.kind, query);
      if (id === this.search) this.results = results;
    } catch (e) {
      if (id === this.search) this.error = errorText(e, this.t);
    }
    if (id === this.search) this.busy = false;
  }

  private choose(kind: Kind): void {
    if (kind === this.kind) return;
    this.kind = kind;
    this.search++;
    this.busy = false;
    this.results = undefined;
    this.error = "";
    void this.run();
  }

  private async add(result: SearchResult): Promise<void> {
    this.adding = result.ref;
    this.error = "";
    try {
      await this.store.add(this.kind, result);
    } catch (e) {
      this.error = errorText(e, this.t);
    }
    this.adding = undefined;
  }

  private row(r: SearchResult) {
    const listed = this.store.data?.assets.some((a) => a.kind === this.kind && a.ref === r.ref);
    return html`<li>
      <div><p>${r.name}</p><p class="soft small">${[r.symbol, r.detail].filter(Boolean).join(" · ")}</p></div>
      ${listed
        ? html`<span class="soft small">${this.t("add.added")}</span>`
        : html`<button type="button" class="icon-btn" ?disabled=${!!this.adding} aria-label=${this.t("add.add", { name: `${r.name} ${r.detail}` })} @click=${() => this.add(r)}>${icon(mdiPlus)}</button>`}
    </li>`;
  }

  render() {
    const { t, kind, results } = this;
    return html`
      <div class="segments" role="group" aria-label=${t("filter.label")}>
        ${(["crypto", "etf"] as const).map((k) => html`<button type="button" aria-pressed=${k === kind} @click=${() => this.choose(k)}>${t(`filter.${k}`)}</button>`)}
      </div>
      <form @submit=${(e: Event) => { e.preventDefault(); void this.run(); }}>
        <input class="input" type="search" enterkeyhint="search" autocomplete="off" autofocus maxlength="120" aria-label=${t(`add.hint_${kind}`)} placeholder=${t(`add.hint_${kind}`)}
          @input=${(e: Event) => (this.query = (e.target as HTMLInputElement).value)}>
        <button class="btn btn--primary" ?disabled=${this.busy}>${t("add.search")}</button>
      </form>
      ${this.error ? html`<p class="error-text" role="alert">${this.error}</p>` : nothing}
      <div role="status">${this.busy ? t("common.loading") : results && !results.length ? t("add.none") : nothing}</div>
      ${results?.length && !this.busy
        ? html`<ul>${results.map((r) => this.row(r))}</ul>${kind === "etf" ? html`<p class="soft small">${t("add.exchange")}</p>` : nothing}`
        : nothing}
    `;
  }
}
