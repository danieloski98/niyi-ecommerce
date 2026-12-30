"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { formatAdminCurrency, ORDER_STATUSES } from "@/lib/data/admin";
import { useAdminStore } from "@/lib/store/use-admin-store";
import type { AdminOrderStatus } from "@/lib/types/admin";

export function OrdersSection() {
  const orders = useAdminStore((state) => state.orders);
  const updateOrderStatus = useAdminStore((state) => state.updateOrderStatus);
  const openOrderDrawer = useAdminStore((state) => state.openOrderDrawer);

  const [statusTab, setStatusTab] = useState<"All" | AdminOrderStatus>("All");
  const [search, setSearch] = useState("");

  const filtered = orders.filter((order) => {
    if (statusTab !== "All" && order.status !== statusTab) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        order.id.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Status Tabs & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {(["All", ...ORDER_STATUSES] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusTab(status)}
              className={`px-3 py-1.5 text-xs rounded-md border whitespace-nowrap transition-colors cursor-pointer ${
                statusTab === status
                  ? "bg-[#141414] text-white border-[#141414]"
                  : "bg-white text-[#6B6B6B] border-[#EAEAEA] hover:text-[#141414]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order ID or customer..."
            aria-label="Search order ID or customer"
            className="pl-9 pr-3 py-2 text-xs bg-white border border-[#EAEAEA] rounded-md w-full sm:w-64 focus:border-[#141414] outline-none"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border border-[#EAEAEA] rounded-lg overflow-hidden">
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
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-[#FAFAFA]/80 transition-colors">
                  <td className="px-6 py-3.5 font-medium text-[#141414]">
                    #{order.id}
                  </td>
                  <td className="px-6 py-3.5">
                    <p className="text-[#141414]">{order.customerName}</p>
                    <p className="text-[11px] text-[#6B6B6B]">{order.customerEmail}</p>
                  </td>
                  <td className="px-6 py-3.5 text-xs text-[#6B6B6B]">{order.date}</td>
                  <td className="px-6 py-3.5 text-[#6B6B6B]">
                    {order.items.reduce((sum, item) => sum + item.qty, 0)}
                  </td>
                  <td className="px-6 py-3.5 font-medium">
                    {formatAdminCurrency(order.total)}
                  </td>
                  <td className="px-6 py-3.5">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value as AdminOrderStatus)
                      }
                      aria-label={`Status for order ${order.id}`}
                      className="text-xs border border-[#EAEAEA] rounded-md px-2 py-1 bg-white outline-none focus:border-[#141414] cursor-pointer"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => openOrderDrawer(order.id)}
                      className="text-xs font-medium text-[#141414] hover:underline cursor-pointer"
                    >
                      Track / Manage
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
