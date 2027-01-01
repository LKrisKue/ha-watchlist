import { LitElement, css, html, nothing, svg, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { bounds, labelRange, labels, ticks } from "../lib/chart.ts";
import type { Format } from "../lib/format.ts";
import { base } from "../styles/base.ts";
import type { Translate } from "./i18n.ts";
import type { ChartData, Range } from "./types.ts";

const TOP = 8;
const BOTTOM = 24;

/**
 * Price as a line. Points are evenly spaced, so nights and weekends without trading leave no gaps.
 * `mini`: only the line, for the overview.
 */
export class PriceChart extends LitElement {
  @property({ attribute: false }) data?: ChartData;
  @property({ attribute: false }) range: Range = "1m";
  @property({ attribute: false }) t!: Translate;
  @property({ attribute: false }) format!: Format;
  @property() name = "";
  @property({ type: Number }) height = 260;
  @property({ type: Boolean }) mini = false;
  @state() private active = -1;
  @state() private width = 0;

  private left = 0;
  private resize = new ResizeObserver(([entry]) => (this.width = entry.contentRect.width));

  static styles = [
    base,
    css`
      :host { display: block; position: relative; min-width: 0; }
      svg { display: block; width: 100%; }
      svg.full { touch-action: pan-y; cursor: crosshair; }
      svg:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 8px; }
      text { fill: var(--ink-soft); font: 400 12px var(--font-text); font-variant-numeric: tabular-nums; }
      .up { color: var(--up); }
      .down { color: var(--down); }
      .flat { color: var(--flat); }
      .rule { stroke: var(--border); stroke-width: 1; }
      .base { stroke: var(--ink-soft); stroke-width: 1; stroke-dasharray: 2 4; }
      .line { fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
      .area { fill: currentColor; opacity: 0.1; }
      .cross { stroke: var(--ink-soft); stroke-width: 1; }
      .dot { fill: currentColor; stroke: var(--surface); stroke-width: 2; }
      .tip {
        position: absolute;
        top: 0;
        display: grid;
        padding: var(--sp-1) var(--sp-3);
        border: 1px solid var(--border);
        border-radius: 8px;
        background: var(--surface);
        font-size: var(--fs-small);
        line-height: 1.4;
        white-space: nowrap;
        pointer-events: none;
      }
      .tip strong { font-size: var(--fs-body); }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.resize.observe(this);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resize.disconnect();
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("data") || changed.has("range")) this.active = -1;
  }

  private onPointer = (e: PointerEvent): void => {
    const box = (e.currentTarget as Element).getBoundingClientRect();
    const last = this.data!.points.length - 1;
    this.active = Math.min(last, Math.max(0, Math.round(((e.clientX - box.left - this.left) / (box.width - this.left)) * last)));
  };

  private onKey = (e: KeyboardEvent): void => {
    const last = this.data!.points.length - 1;
    // Long series would take forever one by one
    const step = Math.max(1, Math.round(last / 60));
    const from = this.active < 0 ? last : this.active;
    const to = { ArrowLeft: from - step, ArrowRight: from + step, Home: 0, End: last, Escape: -1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    this.active = e.key === "Escape" ? -1 : Math.min(last, Math.max(0, to));
  };

  render() {
    const { data, width, height, mini, format, range, t } = this;
    if (!data || !width) return html`<div style="height:${height}px"></div>`;
    const { points, base: reference, currency } = data;
    const last = points.at(-1)![1];
    const trend = last > reference ? "up" : last < reference ? "down" : "flat";
    // The previous close belongs in the picture of a day only; elsewhere it would press the line flat
    const withBase = range === "1d";
    const prices = points.map((p) => p[1]);
    const [min, max] = bounds(withBase ? [...prices, reference] : prices);
    const grid = mini ? undefined : ticks(min, max);
    const texts = grid?.values.map((v) => format.axis(v, grid.step)) ?? [];
    const left = (this.left = mini ? 0 : Math.max(...texts.map((s) => s.length), 0) * 7 + 10);
    const top = mini ? 3 : TOP;
    const bottom = mini ? 3 : BOTTOM;
    const plot = height - top - bottom;
    // Room for the round line end and the dot
    const right = width - (mini ? 2 : 6);
    const x = (i: number) => left + ((right - left) * i) / (points.length - 1);
    const y = (v: number) => top + plot * (1 - (v - min) / (max - min));
    const line = prices.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
    const area = `${line}V${top + plot}H${left}Z`;

    const drawing = svg`<g class=${trend}>
      <path class="area" d=${area}></path>
      ${withBase ? svg`<line class="base" x1=${left} x2=${right} y1=${y(reference)} y2=${y(reference)}></line>` : nothing}
      <path class="line" d=${line}></path>
    </g>`;
    if (mini) return html`<svg viewBox="0 0 ${width} ${height}" height=${height} aria-hidden="true">${drawing}</svg>`;

    const { active } = this;
    const labelled = labelRange(points, range);
    const count = Math.max(2, Math.min(6, Math.floor((right - left) / 90)));
    return html`
      <svg class="full" viewBox="0 0 ${width} ${height}" height=${height} tabindex="0" role="img"
        aria-label=${t("chart.label", { name: this.name, range: t(`long.${range}`) })}
        @pointermove=${this.onPointer} @pointerdown=${this.onPointer} @keydown=${this.onKey}
        @pointerleave=${() => (this.active = -1)} @blur=${() => (this.active = -1)}>
        ${grid!.values.map((v, i) => svg`<line class="rule" x1=${left} x2=${width} y1=${y(v)} y2=${y(v)}></line>
          <text x=${left - 8} y=${y(v) + 4} text-anchor="end">${texts[i]}</text>`)}
        ${drawing}
        ${labels(points, count, (s) => format.tick(s, labelled)).map(
          (l) => svg`<text x=${x(l.index)} y=${height - 6} text-anchor="middle">${l.text}</text>`
        )}
        ${active >= 0
          ? svg`<line class="cross" x1=${x(active)} x2=${x(active)} y1=${top} y2=${top + plot}></line>
              <g class=${trend}><circle class="dot" cx=${x(active)} cy=${y(prices[active])} r="5"></circle></g>`
          : nothing}
      </svg>
      ${active >= 0
        ? html`<div class="tip" role="status" style=${x(active) > (left + right) / 2 ? `right:${width - x(active) + 12}px` : `left:${x(active) + 12}px`}>
            <span class="soft">${format.at(points[active][0], labelled)}</span>
            <strong class="num">${format.price(prices[active], currency)}</strong>
            <span class="num">${format.change((prices[active] / reference - 1) * 100)}</span>
          </div>`
        : nothing}
    `;
  }
}
