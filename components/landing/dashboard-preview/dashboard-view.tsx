import {
  DollarSign,
  ShoppingCart,
  Users,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Revenue", value: "$12,426", trend: +12.5, icon: DollarSign },
  { label: "Orders", value: "284", trend: +8.2, icon: ShoppingCart },
  { label: "Customers", value: "1,429", trend: -2.4, icon: Users },
];

export function DashboardView() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-lg border border-forest-500/20 bg-forest-800/40 p-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-forest-400/70">{s.label}</span>
              <s.icon className="h-3 w-3 text-forest-500" />
            </div>
            <p className="mt-1 text-sm font-bold text-white">{s.value}</p>
            <div className="mt-1 flex items-center gap-0.5">
              {s.trend > 0 ? (
                <ArrowUpRight className="h-2.5 w-2.5 text-emerald-400" />
              ) : (
                <ArrowDownRight className="h-2.5 w-2.5 text-red-400" />
              )}
              <span
                className={cn(
                  "text-[9px] font-medium",
                  s.trend > 0 ? "text-emerald-400" : "text-red-400"
                )}
              >
                {Math.abs(s.trend)}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-forest-500/20 bg-forest-800/40 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-medium text-forest-300">
            Sales Overview
          </span>
          <span className="text-[9px] text-forest-400/60">Last 7 days</span>
        </div>
        <div className="flex items-end gap-[3px]">
          {[35, 52, 40, 65, 48, 72, 58].map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div
                className={cn(
                  "w-full rounded-sm",
                  i === 5 ? "bg-forest-400" : "bg-forest-600/60"
                )}
                style={{ height: `${h}px` }}
              />
              <span className="text-[7px] text-forest-500/60">
                {["M", "T", "W", "T", "F", "S", "S"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-forest-500/20 bg-forest-800/40 p-3">
        <span className="text-[10px] font-medium text-forest-300">
          Recent Activity
        </span>
        <div className="mt-2 space-y-1.5">
          {[
            { text: "New order #1042", time: "2m ago", color: "bg-emerald-400" },
            { text: "Payment received", time: "15m ago", color: "bg-forest-400" },
            { text: "Stock alert: Latte", time: "1h ago", color: "bg-amber-400" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 rounded-md bg-forest-900/50 px-2 py-1.5"
            >
              <div className={cn("h-1.5 w-1.5 rounded-full", item.color)} />
              <span className="flex-1 text-[10px] text-forest-300/80">
                {item.text}
              </span>
              <span className="text-[8px] text-forest-500/50">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
