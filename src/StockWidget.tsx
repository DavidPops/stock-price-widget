import { useMemo, useState } from "react";
import { PriceChart } from "./PriceChart";
import {
  type StockQuote,
  type TimeRange,
  demoQuote,
  generateSeries,
} from "./mockData";

const RANGES: TimeRange[] = ["1D", "1W", "1M", "3M", "1Y", "ALL"];

type Props = {
  quote?: StockQuote;
};

function formatPrice(n: number, currency: string): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export function StockWidget({ quote = demoQuote }: Props) {
  const [range, setRange] = useState<TimeRange>("1D");
  const [watchlisted, setWatchlisted] = useState(false);

  const series = useMemo(
    () => generateSeries(range, quote.price, quote.symbol.length * 7),
    [range, quote.price, quote.symbol],
  );

  const first = series[0] ?? quote.price;
  const last = series[series.length - 1] ?? quote.price;
  const rangePositive = last >= first;
  const displayPositive = quote.change >= 0;

  const marketLabel =
    quote.marketState === "open"
      ? "Market open"
      : quote.marketState === "extended"
        ? "Extended hours"
        : "Market closed";

  return (
    <article className="stock-widget">
      <header className="stock-widget__top">
        <button type="button" className="stock-widget__icon-btn" aria-label="Back">
          <span aria-hidden>‹</span>
        </button>
        <div className="stock-widget__title-block">
          <div className="stock-widget__symbol-row">
            <h1 className="stock-widget__symbol">{quote.symbol}</h1>
            <span className="stock-widget__exchange">{quote.exchange}</span>
          </div>
          <p className="stock-widget__name">{quote.name}</p>
        </div>
        <button
          type="button"
          className={`stock-widget__icon-btn stock-widget__icon-btn--star${watchlisted ? " is-on" : ""}`}
          onClick={() => setWatchlisted((v) => !v)}
          aria-label={watchlisted ? "Remove from watchlist" : "Add to watchlist"}
          aria-pressed={watchlisted}
        >
          <span aria-hidden>{watchlisted ? "★" : "☆"}</span>
        </button>
      </header>

      <section className="stock-widget__price-block" aria-live="polite">
        <p className="stock-widget__price">{formatPrice(quote.price, quote.currency)}</p>
        <p
          className={`stock-widget__change${displayPositive ? " is-up" : " is-down"}`}
        >
          {displayPositive ? "+" : ""}
          {formatPrice(quote.change, quote.currency)} ({displayPositive ? "+" : ""}
          {quote.changePercent.toFixed(2)}%)
        </p>
        <p className="stock-widget__market">{marketLabel} · Illustrative prices</p>
      </section>

      <div className="stock-widget__chart-wrap">
        <PriceChart series={series} positive={rangePositive} className="stock-widget__chart" />
      </div>

      <div className="stock-widget__tabs" role="tablist" aria-label="Chart range">
        {RANGES.map((r) => (
          <button
            key={r}
            type="button"
            role="tab"
            aria-selected={range === r}
            className={`stock-widget__tab${range === r ? " is-active" : ""}`}
            onClick={() => setRange(r)}
          >
            {r}
          </button>
        ))}
      </div>

      <section className="stock-widget__section">
        <h2 className="stock-widget__section-title">Key stats</h2>
        <dl className="stock-widget__stats">
          <div className="stock-widget__stat">
            <dt>Market cap</dt>
            <dd>{quote.stats.marketCap}</dd>
          </div>
          <div className="stock-widget__stat">
            <dt>P/E</dt>
            <dd>{quote.stats.pe}</dd>
          </div>
          <div className="stock-widget__stat">
            <dt>52W high</dt>
            <dd>{quote.stats.week52High}</dd>
          </div>
          <div className="stock-widget__stat">
            <dt>52W low</dt>
            <dd>{quote.stats.week52Low}</dd>
          </div>
          <div className="stock-widget__stat">
            <dt>Volume</dt>
            <dd>{quote.stats.volume}</dd>
          </div>
          <div className="stock-widget__stat">
            <dt>Avg volume</dt>
            <dd>{quote.stats.avgVolume}</dd>
          </div>
        </dl>
      </section>

      <section className="stock-widget__section">
        <h2 className="stock-widget__section-title">About</h2>
        <p className="stock-widget__about">{quote.about}</p>
      </section>

      <footer className="stock-widget__actions">
        <button type="button" className="stock-widget__btn stock-widget__btn--secondary">
          Sell
        </button>
        <button type="button" className="stock-widget__btn stock-widget__btn--primary">
          Buy
        </button>
      </footer>
    </article>
  );
}
