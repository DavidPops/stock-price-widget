import { useMemo } from "react";

type Props = {
  series: number[];
  positive: boolean;
  className?: string;
};

export function PriceChart({ series, positive, className }: Props) {
  const { linePath, areaPath } = useMemo(() => {
    if (series.length < 2) {
      return { linePath: "", areaPath: "" };
    }
    const minV = Math.min(...series);
    const maxV = Math.max(...series);
    const pad = (maxV - minV) * 0.08 || minV * 0.01 || 1;
    const lo = minV - pad;
    const hi = maxV + pad;
    const w = 100;
    const h = 48;
    const n = series.length - 1;
    const pts = series.map((v, i) => {
      const x = (i / n) * w;
      const y = h - ((v - lo) / (hi - lo)) * h;
      return [x, y] as const;
    });
    const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
    const area = `${line} L${w},${h} L0,${h} Z`;
    return { linePath: line, areaPath: area };
  }, [series]);

  const stroke = positive ? "var(--chart-line)" : "var(--danger)";
  const fill = positive ? "var(--chart-fill)" : "rgba(255, 107, 107, 0.12)";

  return (
    <svg
      className={className}
      viewBox="0 0 100 48"
      preserveAspectRatio="none"
      role="img"
      aria-label="Price chart"
    >
      <defs>
        <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={positive ? "#6ee7a8" : "#ff6b6b"} stopOpacity="0.25" />
          <stop offset="100%" stopColor={positive ? "#6ee7a8" : "#ff6b6b"} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#chartFill)" />
      <path d={linePath} fill="none" stroke={stroke} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
