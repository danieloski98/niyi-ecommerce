"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { formatAdminCurrency } from "@/lib/data/admin";
import { useAdminStore } from "@/lib/store/use-admin-store";
import { AdminStatusBadge } from "@/components/admin/ui/status-badge";

export function UsersSection() {
  const users = useAdminStore((state) => state.users);
  const orders = useAdminStore((state) => state.orders);
  const openUserDrawer = useAdminStore((state) => state.openUserDrawer);

  const [search, setSearch] = useState("");

  const filtered = search.trim()
    ? users.filter((u) => {
        const q = search.toLowerCase();
        return (
          u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
        );
      })
    : users;

  return (
    <div className="space-y-5">
      <div className="relative w-full sm:w-72">
        <Search className="w-4 h-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customers..."
          aria-label="Search customers"
          className="pl-9 pr-3 py-2 text-xs bg-white border border-[#EAEAEA] rounded-md w-full focus:border-[#141414] outline-none"
        />
      </div>

      <div className="bg-white border border-[#EAEAEA] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FAFAFA] text-[#6B6B6B] text-[11px] uppercase tracking-wider border-b border-[#EAEAEA]">
              <tr>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Phone</th>
                <th className="px-6 py-3 font-medium">Orders</th>
                <th className="px-6 py-3 font-medium">Total Spent</th>
                <th className="px-6 py-3 font-medium">Joined</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA]">
              {filtered.map((user) => {
                const userOrders = orders.filter((o) => o.userId === user.id);
                const spent = userOrders.reduce((sum, o) => sum + o.total, 0);
                return (
                  <tr
                    key={user.id}
                    onClick={() => openUserDrawer(user.id)}
                    className="hover:bg-[#FAFAFA] cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-3.5">
                      <p className="font-medium text-[#141414]">{user.name}</p>
                      <p className="text-[11px] text-[#6B6B6B]">{user.email}</p>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#6B6B6B]">{user.phone}</td>
                    <td className="px-6 py-3.5">{userOrders.length}</td>
                    <td className="px-6 py-3.5 font-medium">
                      {formatAdminCurrency(spent)}
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#6B6B6B]">
                      {user.joinedDate}
                    </td>
                    <td className="px-6 py-3.5">
                      <AdminStatusBadge status={user.status} />
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <span className="text-xs font-medium text-[#141414] hover:underline">
                        View Details
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
