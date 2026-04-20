export type TimeRange = "1D" | "1W" | "1M" | "3M" | "1Y" | "ALL";

export type StockQuote = {
  symbol: string;
  name: string;
  exchange: string;
  currency: string;
  price: number;
  change: number;
  changePercent: number;
  marketState: "open" | "closed" | "extended";
  stats: {
    marketCap: string;
    pe: string;
    week52High: string;
    week52Low: string;
    volume: string;
    avgVolume: string;
  };
  about: string;
};

/** Deterministic pseudo-random for stable mock charts */
function seededNoise(seed: number, i: number): number {
  const x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function generateSeries(
  range: TimeRange,
  basePrice: number,
  seed = 42,
): number[] {
  const configs: Record<TimeRange, { points: number; volatility: number }> = {
    "1D": { points: 78, volatility: 0.0012 },
    "1W": { points: 7 * 16, volatility: 0.002 },
    "1M": { points: 30, volatility: 0.004 },
    "3M": { points: 66, volatility: 0.006 },
    "1Y": { points: 52, volatility: 0.012 },
    ALL: { points: 60, volatility: 0.018 },
  };
  const { points, volatility } = configs[range];
  const out: number[] = [];
  let p = basePrice * 0.92;
  for (let i = 0; i < points; i++) {
    const drift = (basePrice - p) * 0.002;
    const shock = (seededNoise(seed, i) - 0.5) * volatility * basePrice;
    p = Math.max(0.01, p + drift + shock);
    out.push(p);
  }
  out[out.length - 1] = basePrice;
  return out;
}

export const demoQuote: StockQuote = {
  symbol: "NVDA",
  name: "NVIDIA",
  exchange: "Nasdaq",
  currency: "USD",
  price: 188.42,
  change: 4.26,
  changePercent: 2.31,
  marketState: "open",
  stats: {
    marketCap: "$4.62T",
    pe: "52.4",
    week52High: "$212.19",
    week52Low: "$86.62",
    volume: "48.2M",
    avgVolume: "44.1M",
  },
  about:
    "NVIDIA designs GPUs and AI accelerators for gaming, data centers, and automotive. The company is a major supplier of hardware and software for accelerated computing.",
};
