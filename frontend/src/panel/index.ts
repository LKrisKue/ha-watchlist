import { define } from "../shared/define.ts";
import { PriceChart } from "../shared/price-chart.ts";
import { AddForm } from "./add-form.ts";
import { WatchlistSheet } from "./sheet.ts";
import { SortList } from "./sort-list.ts";
import { WatchlistPanel } from "./watchlist-panel.ts";

define("wl-price-chart", PriceChart);
define("wl-sheet", WatchlistSheet);
define("wl-sort-list", SortList);
define("wl-add-form", AddForm);
define("watchlist-panel", WatchlistPanel);
console.info(`Watchlist ${__VERSION__}`);
