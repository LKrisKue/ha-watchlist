import { LitElement, css, html, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { repeat } from "lit/directives/repeat.js";
import { moved, placeAt } from "../lib/order.ts";
import type { Translate } from "../shared/i18n.ts";
import { icon, mdiDragHorizontalVariant } from "../shared/icons.ts";
import type { Asset } from "../shared/types.ts";
import { base } from "../styles/base.ts";

/** Distance to the edge of the sheet at which it starts to scroll, and px per step */
const EDGE = 56;
const SCROLL = 8;

interface Drag {
  id: string;
  from: number;
  to: number;
  startY: number;
  y: number;
  startScroll: number;
  rows: { top: number; height: number }[];
}

/**
 * Rows to drag into order, with mouse, finger or arrow keys. While dragging, the rows are only shifted
 * visually; "sorted" with all ids follows when the row is dropped.
 */
export class SortList extends LitElement {
  @property({ attribute: false }) assets: Asset[] = [];
  @property({ attribute: false }) t!: Translate;
  @state() private drag?: Drag;
  /** New order, shown until the backend confirms it */
  @state() private pending?: Asset[];

  private timer?: ReturnType<typeof setInterval>;

  static styles = [
    base,
    css`
      :host { display: block; user-select: none; -webkit-user-select: none; }
      li { position: relative; display: flex; align-items: center; gap: var(--sp-2); min-height: 48px; border-bottom: 1px solid var(--border); background: var(--surface); }
      li:last-child { border-bottom: 0; }
      .dragging li { transition: transform 150ms; }
      .dragging li.held { z-index: 1; border-color: transparent; border-radius: 8px; box-shadow: 0 4px 16px rgb(0 0 0 / 0.25); transition: none; }
      .handle { display: grid; place-items: center; flex: none; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 8px; background: none; color: var(--ink-soft); cursor: grab; touch-action: none; }
      .held .handle { cursor: grabbing; }
      .handle svg { width: 24px; height: 24px; }
      .name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    `,
  ];

  protected willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("assets")) this.pending = undefined;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stop();
  }

  /** Back to the stored order, after a failure */
  reset(): void {
    this.pending = undefined;
  }

  private get list(): Asset[] {
    return this.pending ?? this.assets;
  }

  private get scroller(): Element | null | undefined {
    return this.closest("wl-sheet")?.shadowRoot?.querySelector("dialog");
  }

  private stop(): void {
    clearInterval(this.timer);
    this.drag = undefined;
  }

  private start(e: PointerEvent, index: number): void {
    if (e.button !== 0 || this.drag) return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    const rows = [...this.renderRoot.querySelectorAll("li")].map((li) => {
      const { top, height } = li.getBoundingClientRect();
      return { top, height };
    });
    this.drag = { id: this.list[index].id, from: index, to: index, startY: e.clientY, y: e.clientY, startScroll: this.scroller?.scrollTop ?? 0, rows };
    this.timer = setInterval(() => this.scrollAtEdge(), 16);
  }

  private get offset(): number {
    const d = this.drag!;
    return d.y - d.startY + (this.scroller?.scrollTop ?? 0) - d.startScroll;
  }

  private follow(y: number): void {
    const d = this.drag;
    if (!d) return;
    d.y = y;
    const row = d.rows[d.from];
    this.drag = { ...d, to: placeAt(d.rows, d.from, row.top + row.height / 2 + this.offset) };
  }

  private scrollAtEdge(): void {
    const { scroller, drag } = this;
    if (!scroller || !drag) return;
    const { top, bottom } = scroller.getBoundingClientRect();
    const step = drag.y < top + EDGE ? -SCROLL : drag.y > bottom - EDGE ? SCROLL : 0;
    const before = scroller.scrollTop;
    // Only as long as the list reaches beyond the edge
    const list = this.getBoundingClientRect();
    if (!step || (step < 0 ? list.top >= top + EDGE : list.bottom <= bottom - EDGE)) return;
    scroller.scrollTop += step;
    if (scroller.scrollTop !== before) this.follow(drag.y);
  }

  private drop(): void {
    const d = this.drag;
    this.stop();
    if (d && d.from !== d.to) this.commit(d.from, d.to);
  }

  private commit(from: number, to: number): void {
    this.pending = moved(this.list, from, to);
    this.dispatchEvent(new CustomEvent("sorted", { detail: this.pending.map((a) => a.id) }));
  }

  private async onKey(e: KeyboardEvent, index: number): Promise<void> {
    if (e.key === "Escape" && this.drag) {
      e.preventDefault();
      this.stop();
      return;
    }
    const to = index + ({ ArrowUp: -1, ArrowDown: 1 }[e.key] ?? 0);
    if (to === index) return;
    e.preventDefault();
    if (this.drag || to < 0 || to >= this.list.length) return;
    this.commit(index, to);
    // Moving a row in the page takes the focus away
    await this.updateComplete;
    this.renderRoot.querySelectorAll<HTMLElement>(".handle")[to]?.focus();
  }

  private shift(index: number): string {
    const d = this.drag;
    if (!d) return "";
    if (index === d.from) return `transform:translateY(${this.offset}px)`;
    const height = d.rows[d.from].height;
    if (index > d.from && index <= d.to) return `transform:translateY(${-height}px)`;
    return index < d.from && index >= d.to ? `transform:translateY(${height}px)` : "";
  }

  render() {
    const { list, drag, t } = this;
    return html`<ul class=${drag ? "dragging" : ""}>
      ${repeat(
        list,
        (a) => a.id,
        (a, i) => html`<li class=${a.id === drag?.id ? "held" : ""} style=${this.shift(i)}>
          <button type="button" class="handle" aria-label=${t("settings.drag", { name: a.name, place: i + 1, count: list.length })}
            @pointerdown=${(e: PointerEvent) => this.start(e, i)} @pointermove=${(e: PointerEvent) => this.follow(e.clientY)}
            @pointerup=${this.drop} @pointercancel=${this.stop} @keydown=${(e: KeyboardEvent) => this.onKey(e, i)}>${icon(mdiDragHorizontalVariant)}</button>
          <span class="name">${a.name}</span><span class="soft small">${a.symbol}</span>
        </li>`
      )}
    </ul>`;
  }
}
