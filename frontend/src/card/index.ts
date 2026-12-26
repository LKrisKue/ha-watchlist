import { define } from "../shared/define.ts";
import { createTranslator } from "../shared/i18n.ts";
import { PriceChart } from "../shared/price-chart.ts";
import { WatchlistCardEditor } from "./card-editor.ts";
import { WatchlistCard } from "./watchlist-card.ts";

declare global {
  interface Window {
    customCards?: { type: string; name: string; description: string; preview: boolean }[];
  }
}

define("wl-price-chart", PriceChart);
define("watchlist-card", WatchlistCard);
define("watchlist-card-editor", WatchlistCardEditor);

window.customCards ??= [];
if (!window.customCards.some((c) => c.type === "watchlist-card")) {
  const t = createTranslator(document.documentElement.lang || navigator.language);
  window.customCards.push({ type: "watchlist-card", name: t("card.name"), description: t("card.description"), preview: true });
}
