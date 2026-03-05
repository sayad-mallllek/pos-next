import { cn } from "@/lib/utils";

const orders = [
  { id: "#1042", customer: "Table 5", items: 3, total: "$24.50", status: "Preparing", statusColor: "bg-amber-400/20 text-amber-300" },
  { id: "#1041", customer: "Table 2", items: 2, total: "$18.99", status: "Ready", statusColor: "bg-emerald-400/20 text-emerald-300" },
  { id: "#1040", customer: "Takeout", items: 5, total: "$42.00", status: "Completed", statusColor: "bg-forest-400/20 text-forest-300" },
  { id: "#1039", customer: "Table 8", items: 1, total: "$8.50", status: "Completed", statusColor: "bg-forest-400/20 text-forest-300" },
];

export function OrdersView() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-medium text-forest-300">
          Active Orders
        </span>
        <div className="flex gap-1">
          {["All", "Active", "Done"].map((f, i) => (
            <div
              key={f}
              className={cn(
                "rounded-full px-2 py-0.5 text-[8px] font-medium",
                i === 1
                  ? "bg-forest-500 text-white"
                  : "bg-forest-800/60 text-forest-500/50"
              )}
            >
              {f}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        {orders.map((o) => (
          <div
            key={o.id}
            className="flex items-center gap-2 rounded-lg border border-forest-500/15 bg-forest-800/40 px-2.5 py-2"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-semibold text-forest-200">
                  {o.id}
                </span>
                <span className="text-[9px] text-forest-500/50">·</span>
                <span className="text-[9px] text-forest-400/60">
                  {o.customer}
                </span>
              </div>
              <span className="text-[9px] text-forest-500/50">
                {o.items} items
              </span>
            </div>
            <span className="text-[10px] font-semibold text-forest-300">
              {o.total}
            </span>
            <div
              className={cn(
                "rounded-full px-1.5 py-0.5 text-[8px] font-medium",
                o.statusColor
              )}
            >
              {o.status}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-forest-500/20 bg-forest-800/40 p-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[9px] text-forest-400/60">
            Today&apos;s total
          </span>
          <span className="text-xs font-bold text-white">$1,247.50</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full rounded-full bg-forest-800">
          <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-forest-500 to-forest-400" />
        </div>
        <div className="mt-1 flex justify-between">
          <span className="text-[8px] text-forest-500/50">Daily goal</span>
          <span className="text-[8px] text-forest-400/60">75%</span>
        </div>
      </div>
    </div>
  );
}
