import type { ReactiveElement } from "lit";
import type { Asset, ChartData, HomeAssistant, Kind, Range, SearchResult, Snapshot, View } from "./types.ts";

const RETRY_MS = 1500;

export interface ChartState {
  data?: ChartData;
  error?: unknown;
  loading: boolean;
  /** Snapshot it belongs to; new quotes ask for a new chart */
  version: number;
}

/** List and charts, kept live through watchlist/subscribe. Caching for all viewers is done by the backend. */
export class WatchlistStore {
  data?: Snapshot;
  fatal?: unknown;

  private version = 0;
  private charts = new Map<string, ChartState>();
  private hass?: HomeAssistant;
  private hosts = new Set<ReactiveElement>();
  private unsubscribe?: Promise<() => void>;
  private retry?: ReturnType<typeof setTimeout>;

  attach(host: ReactiveElement): void {
    this.hosts.add(host);
  }

  detach(host: ReactiveElement): void {
    this.hosts.delete(host);
  }

  private notify(): void {
    for (const host of this.hosts) host.requestUpdate();
  }

  connect(hass: HomeAssistant): void {
    this.hass = hass;
    if (this.unsubscribe) return;
    const subscription = hass.connection.subscribeMessage<Snapshot | { closed: true }>((e) => this.handle(e), {
      type: "watchlist/subscribe",
    });
    this.unsubscribe = subscription;
    subscription.catch((e: unknown) => {
      if (this.unsubscribe !== subscription) return;
      if ((e as { code?: string } | undefined)?.code === "not_loaded") this.reconnect();
      else this.fatal = e;
      this.notify();
    });
  }

  disconnect(): void {
    clearTimeout(this.retry);
    const unsubscribe = this.unsubscribe;
    this.unsubscribe = undefined;
    unsubscribe?.then((stop) => stop()).catch(() => {});
  }

  /** The integration is being reloaded: ask again in a moment */
  private reconnect(): void {
    this.disconnect();
    this.retry = setTimeout(() => this.hass && this.connect(this.hass), RETRY_MS);
  }

  /** Applies a message from the backend. Public for tests. */
  handle(event: Snapshot | { closed: true }): void {
    if ("closed" in event) this.reconnect();
    else {
      this.data = event;
      this.fatal = undefined;
      this.version++;
    }
    this.notify();
  }

  asset(id: string | undefined): Asset | undefined {
    return this.data?.assets.find((a) => a.id === id);
  }

  /** The chart as far as it is known; asks for it when missing or older than the quotes */
  chart(id: string, range: Range): ChartState {
    const key = `${id}|${range}`;
    const known = this.charts.get(key);
    if (known && (known.loading || known.version === this.version)) return known;
    const state: ChartState = { data: known?.data, loading: true, version: this.version };
    this.charts.set(key, state);
    this.call<ChartData>("chart", { asset_id: id, range }).then(
      (data) => Object.assign(state, { data, error: undefined, loading: false }),
      // A chart that is already there stays
      (error: unknown) => Object.assign(state, { error, loading: false })
    ).then(() => this.notify());
    return state;
  }

  retryChart(id: string, range: Range): void {
    this.charts.delete(`${id}|${range}`);
    this.notify();
  }

  private call<T>(command: string, payload: Record<string, unknown>): Promise<T> {
    return this.hass!.callWS<T>({ type: `watchlist/${command}`, ...payload });
  }

  search(kind: Kind, query: string): Promise<SearchResult[]> {
    return this.call("search", { kind, query });
  }

  add(kind: Kind, { ref, name, symbol }: SearchResult): Promise<string> {
    return this.call("add", { kind, ref, name, symbol });
  }

  setView(change: Partial<View>): Promise<void> {
    return this.call("view", change);
  }

  remove(asset_id: string): Promise<void> {
    return this.call("remove", { asset_id });
  }

  /** Moves an asset by one place among those shown */
  move(id: string, step: -1 | 1): Promise<void> {
    const order = this.data!.assets.map((a) => a.id);
    const from = order.indexOf(id);
    const to = from + step;
    if (to < 0 || to >= order.length) return Promise.resolve();
    [order[from], order[to]] = [order[to], order[from]];
    return this.call("sort", { order });
  }
}
