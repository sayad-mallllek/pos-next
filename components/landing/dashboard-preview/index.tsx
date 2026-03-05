"use client";

import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DashboardView } from "./dashboard-view";
import { ProductsView } from "./products-view";
import { OrdersView } from "./orders-view";
import { AnalyticsView } from "./analytics-view";

type View = "dashboard" | "products" | "orders" | "analytics";

const slides: { id: View; label: string; icon: React.ElementType }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Package },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

const INTERVAL_MS = 4000;

const views: Record<View, React.ReactNode> = {
  dashboard: <DashboardView />,
  products: <ProductsView />,
  orders: <OrdersView />,
  analytics: <AnalyticsView />,
};

export function DashboardPreview() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-16 w-full max-w-5xl">
      <div className="overflow-hidden rounded-xl border border-forest-500/20 bg-forest-900/80 shadow-2xl backdrop-blur-sm">
        {/* Window Header */}
        <div className="flex items-center gap-2 border-b border-forest-500/20 bg-forest-950/80 px-4 py-3">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <div className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 text-center">
            <span className="text-xs text-forest-300/60">POS Dashboard</span>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="flex items-center gap-2 border-b border-forest-500/10 bg-forest-950/40 px-4 py-2">
          {slides.map((slide, i) => {
            const Icon = slide.icon;
            return (
              <div
                key={slide.id}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-all duration-500",
                  i === activeIndex
                    ? "bg-forest-500/20 text-forest-300"
                    : "text-forest-500/30"
                )}
              >
                <Icon className="h-3 w-3" />
                <span className="text-[11px] font-medium">{slide.label}</span>
              </div>
            );
          })}
        </div>

        {/* Carousel Content */}
        <div className="relative min-h-[340px] overflow-hidden p-4">
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              className={cn(
                "absolute inset-0 p-4 transition-all duration-700 ease-in-out",
                i === activeIndex
                  ? "translate-x-0 opacity-100"
                  : i < activeIndex ||
                      (activeIndex === 0 && i === slides.length - 1 && i !== 0)
                    ? "-translate-x-full opacity-0"
                    : "translate-x-full opacity-0"
              )}
            >
              {views[slide.id]}
            </div>
          ))}
        </div>

        {/* Progress Dots + Bar */}
        <div className="flex items-center gap-3 border-t border-forest-500/10 px-4 py-2.5">
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  i === activeIndex
                    ? "w-4 bg-forest-400"
                    : "w-1.5 bg-forest-700/50"
                )}
              />
            ))}
          </div>
          <div className="flex-1">
            <div className="h-0.5 w-full rounded-full bg-forest-800/50">
              <div
                className="h-full rounded-full bg-forest-500/60 transition-all duration-500"
                style={{
                  width: `${((activeIndex + 1) / slides.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
