import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

export function AnalyticsView() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: "Avg. Order Value", value: "$18.40", change: "+5.2%" },
          { label: "Conversion Rate", value: "68%", change: "+2.1%" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-forest-500/20 bg-forest-800/40 p-2.5"
          >
            <span className="text-[9px] text-forest-400/60">{kpi.label}</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm font-bold text-white">{kpi.value}</span>
              <span className="text-[9px] font-medium text-emerald-400">
                {kpi.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-forest-500/20 bg-forest-800/40 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-medium text-forest-300">
            Revenue Trend
          </span>
          <MoreHorizontal className="h-3 w-3 text-forest-500/40" />
        </div>
        <svg
          viewBox="0 0 200 60"
          className="h-14 w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#127099" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#127099" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,45 Q25,40 40,35 T80,20 T120,28 T160,12 T200,18"
            stroke="#339be0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M0,45 Q25,40 40,35 T80,20 T120,28 T160,12 T200,18 V60 H0 Z"
            fill="url(#chartGrad)"
          />
          {[
            [0, 45],
            [40, 35],
            [80, 20],
            [120, 28],
            [160, 12],
            [200, 18],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="2.5"
              fill="#04181a"
              stroke="#339be0"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>

      <div className="rounded-lg border border-forest-500/20 bg-forest-800/40 p-3">
        <span className="text-[10px] font-medium text-forest-300">
          Top Categories
        </span>
        <div className="mt-2 space-y-2">
          {[
            { name: "Beverages", pct: 42, color: "bg-forest-400" },
            { name: "Food", pct: 31, color: "bg-forest-500" },
            { name: "Desserts", pct: 18, color: "bg-forest-600" },
            { name: "Other", pct: 9, color: "bg-forest-700" },
          ].map((cat) => (
            <div key={cat.name} className="space-y-0.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] text-forest-300/70">
                  {cat.name}
                </span>
                <span className="text-[9px] font-medium text-forest-300">
                  {cat.pct}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-forest-900/60">
                <div
                  className={cn("h-full rounded-full", cat.color)}
                  style={{ width: `${cat.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-forest-500/20 bg-forest-800/40 p-3">
        <span className="text-[10px] font-medium text-forest-300">
          Peak Hours
        </span>
        <div className="mt-2 flex items-end gap-[2px]">
          {[10, 15, 30, 55, 80, 95, 85, 70, 90, 60, 40, 20].map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-0.5">
              <div
                className={cn(
                  "w-full rounded-sm",
                  h > 80 ? "bg-forest-400" : "bg-forest-600/50"
                )}
                style={{ height: `${h * 0.4}px` }}
              />
              <span className="text-[6px] text-forest-500/40">{8 + i}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
