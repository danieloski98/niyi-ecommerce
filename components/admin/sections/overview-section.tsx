"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, Package, ShoppingBag, TrendingUp } from "lucide-react";
import {
  formatAdminCurrency,
  getProductTotalStock,
  SALES_DATA_BY_YEAR,
} from "@/lib/data/admin";
import { useAdminStore } from "@/lib/store/use-admin-store";
import { AdminStatusBadge } from "@/components/admin/ui/status-badge";

export function OverviewSection() {
  const products = useAdminStore((state) => state.products);
  const orders = useAdminStore((state) => state.orders);
  const openOrderDrawer = useAdminStore((state) => state.openOrderDrawer);

  const [chartYear, setChartYear] = useState<"2026" | "2025">("2026");
  const [chartMetric, setChartMetric] = useState<"sales" | "orders">("sales");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const data = SALES_DATA_BY_YEAR[chartYear];
  const maxValue = Math.max(...data.map((d) => d[chartMetric]));
  const totalSalesYear = data.reduce((sum, d) => sum + d.sales, 0);

  const lowStockCount = products.filter((p) => {
    const total = getProductTotalStock(p);
    return total > 0 && total <= 8;
  }).length;

  const pendingOrdersCount = orders.filter(
    (o) => o.status === "Pending" || o.status === "Processing"
  ).length;

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-[#EAEAEA] rounded-lg p-6">
          <div className="flex items-center justify-between text-[#6B6B6B]">
            <span className="text-xs font-medium uppercase tracking-wider">
              Total Sales ({chartYear})
            </span>
            <TrendingUp className="w-4 h-4" />
          </div>
          <p className="text-3xl font-semibold text-[#141414] mt-3">
            {formatAdminCurrency(totalSalesYear)}
          </p>
          <p className="text-xs text-emerald-700 mt-1.5">
            +18.4% compared to prior year
          </p>
        </div>

        <Link
          href="/admin/products"
          className="bg-white border border-[#EAEAEA] rounded-lg p-6 text-left hover:border-[#141414]/40 transition-colors block"
        >
          <div className="flex items-center justify-between text-[#6B6B6B]">
            <span className="text-xs font-medium uppercase tracking-wider">
              Total Products
            </span>
            <Package className="w-4 h-4" />
          </div>
          <p className="text-3xl font-semibold text-[#141414] mt-3">
            {products.length}
          </p>
          <p className="text-xs text-amber-700 mt-1.5">
            {lowStockCount} low stock alert{lowStockCount !== 1 ? "s" : ""}
          </p>
        </Link>

        <Link
          href="/admin/orders"
          className="bg-white border border-[#EAEAEA] rounded-lg p-6 text-left hover:border-[#141414]/40 transition-colors block"
        >
          <div className="flex items-center justify-between text-[#6B6B6B]">
            <span className="text-xs font-medium uppercase tracking-wider">
              Total Orders
            </span>
            <ShoppingBag className="w-4 h-4" />
          </div>
          <p className="text-3xl font-semibold text-[#141414] mt-3">
            {orders.length}
          </p>
          <p className="text-xs text-[#6B6B6B] mt-1.5">
            {pendingOrdersCount} awaiting fulfillment
          </p>
        </Link>
      </div>

      {/* Interactive Sales per Month Chart */}
      <div className="bg-white border border-[#EAEAEA] rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-base font-semibold text-[#141414]">Sales per Month</h2>
            <p className="text-xs text-[#6B6B6B] mt-0.5">
              Hover over any month to inspect exact performance figures.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex bg-[#FAFAFA] border border-[#EAEAEA] rounded-md p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setChartMetric("sales")}
                className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                  chartMetric === "sales"
                    ? "bg-white text-[#141414] font-medium shadow-sm"
                    : "text-[#6B6B6B]"
                }`}
              >
                Sales ($)
              </button>
              <button
                type="button"
                onClick={() => setChartMetric("orders")}
                className={`px-3 py-1 rounded transition-colors cursor-pointer ${
                  chartMetric === "orders"
                    ? "bg-white text-[#141414] font-medium shadow-sm"
                    : "text-[#6B6B6B]"
                }`}
              >
                Orders
              </button>
            </div>

            <select
              value={chartYear}
              onChange={(e) => setChartYear(e.target.value as "2026" | "2025")}
              aria-label="Select sales year"
              className="text-xs border border-[#EAEAEA] rounded-md px-2.5 py-1.5 bg-white outline-none focus:border-[#141414] cursor-pointer"
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
          </div>
        </div>

        {/* Crisp Interactive Bar Chart */}
        <div className="relative h-64 w-full flex items-end gap-2 sm:gap-4 pt-8 pb-6 border-b border-[#EAEAEA]">
          {[0.25, 0.5, 0.75, 1].map((line) => (
            <div
              key={line}
              className="absolute left-0 right-0 border-t border-dashed border-[#EAEAEA] pointer-events-none"
              style={{ bottom: `${24 + line * 195}px` }}
            />
          ))}

          {data.map((item, idx) => {
            const val = item[chartMetric];
            const heightPx = Math.max(8, (val / maxValue) * 195);
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={item.month}
                className="flex-1 flex flex-col items-center relative h-full justify-end group"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {isHovered && (
                  <div className="absolute -top-2 z-10 bg-[#141414] text-white text-[11px] px-2.5 py-1.5 rounded-md shadow-md whitespace-nowrap pointer-events-none">
                    <p className="font-medium">
                      {item.month} {chartYear}
                    </p>
                    <p className="text-neutral-300">
                      {chartMetric === "sales"
                        ? formatAdminCurrency(item.sales)
                        : `${item.orders} orders`}
                    </p>
                  </div>
                )}
                <div
                  className={`w-full max-w-[38px] rounded-t-sm transition-all duration-200 ${
                    isHovered
                      ? "bg-[#141414]"
                      : "bg-[#141414]/80 group-hover:bg-[#141414]"
                  }`}
                  style={{ height: `${heightPx}px` }}
                />
                <span className="text-[11px] text-[#6B6B6B] mt-2 absolute -bottom-6">
                  {item.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white border border-[#EAEAEA] rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-[#EAEAEA] flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#141414]">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-xs font-medium text-[#141414] hover:underline flex items-center gap-1"
          >
            View all <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FAFAFA] text-[#6B6B6B] text-[11px] uppercase tracking-wider border-b border-[#EAEAEA]">
              <tr>
                <th className="px-6 py-3 font-medium">Order ID</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Items</th>
                <th className="px-6 py-3 font-medium">Total</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA]">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-[#FAFAFA]/80 transition-colors">
                  <td className="px-6 py-3.5 font-medium text-[#141414]">
                    #{order.id}
                  </td>
                  <td className="px-6 py-3.5 text-[#141414]">{order.customerName}</td>
                  <td className="px-6 py-3.5 text-[#6B6B6B] text-xs">{order.date}</td>
                  <td className="px-6 py-3.5 text-[#6B6B6B]">
                    {order.items.reduce((sum, item) => sum + item.qty, 0)}
                  </td>
                  <td className="px-6 py-3.5 font-medium">
                    {formatAdminCurrency(order.total)}
                  </td>
                  <td className="px-6 py-3.5">
                    <AdminStatusBadge status={order.status} />
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => openOrderDrawer(order.id)}
                      className="text-xs font-medium text-[#141414] hover:underline cursor-pointer"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
