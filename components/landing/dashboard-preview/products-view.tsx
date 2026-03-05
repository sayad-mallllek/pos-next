import { Search, Coffee, Sandwich, CakeSlice, IceCream } from "lucide-react";
import { cn } from "@/lib/utils";

const products = [
  { name: "Cappuccino", price: "$4.50", icon: Coffee, color: "bg-amber-900/40" },
  { name: "Club Sandwich", price: "$8.99", icon: Sandwich, color: "bg-emerald-900/40" },
  { name: "Cheesecake", price: "$6.50", icon: CakeSlice, color: "bg-pink-900/40" },
  { name: "Gelato", price: "$5.00", icon: IceCream, color: "bg-sky-900/40" },
  { name: "Espresso", price: "$3.50", icon: Coffee, color: "bg-amber-900/40" },
  { name: "Panini", price: "$7.99", icon: Sandwich, color: "bg-emerald-900/40" },
];

export function ProductsView() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 rounded-lg bg-forest-800/60 px-2.5 py-1.5">
        <Search className="h-3 w-3 text-forest-500/60" />
        <span className="text-[10px] text-forest-500/40">
          Search products...
        </span>
      </div>

      <div className="flex gap-1.5">
        {["All", "Drinks", "Food", "Desserts"].map((cat, i) => (
          <div
            key={cat}
            className={cn(
              "rounded-full px-2 py-0.5 text-[9px] font-medium",
              i === 0
                ? "bg-forest-500 text-white"
                : "bg-forest-800/60 text-forest-400/60"
            )}
          >
            {cat}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {products.map((p, i) => (
          <div
            key={i}
            className="rounded-lg border border-forest-500/15 bg-forest-800/40 p-2"
          >
            <div
              className={cn(
                "flex h-10 items-center justify-center rounded-md",
                p.color
              )}
            >
              <p.icon className="h-4 w-4 text-forest-300/70" />
            </div>
            <p className="mt-1.5 truncate text-[10px] font-medium text-forest-200">
              {p.name}
            </p>
            <p className="text-[10px] font-semibold text-forest-400">
              {p.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
