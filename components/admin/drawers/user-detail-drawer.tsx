"use client";

import { useState } from "react";
import { Edit2, Mail, MapPin, Phone } from "lucide-react";
import { formatAdminCurrency } from "@/lib/data/admin";
import type { AdminCustomer, AdminOrder, CustomerStatus } from "@/lib/types/admin";
import { DrawerShell } from "@/components/admin/ui/drawer-shell";
import { AdminStatusBadge } from "@/components/admin/ui/status-badge";

interface UserDetailDrawerProps {
  user: AdminCustomer | null;
  orders: AdminOrder[];
  onClose: () => void;
  onSaveUser: (user: AdminCustomer) => void;
  onOpenOrder: (orderId: string) => void;
}

export function UserDetailDrawer({
  user,
  orders,
  onClose,
  onSaveUser,
  onOpenOrder,
}: UserDetailDrawerProps) {
  if (!user) return null;

  return (
    <UserDetailDrawerBody
      key={`${user.id}-${user.name}-${user.email}-${user.status}`}
      user={user}
      orders={orders}
      onClose={onClose}
      onSaveUser={onSaveUser}
      onOpenOrder={onOpenOrder}
    />
  );
}

function UserDetailDrawerBody({
  user,
  orders,
  onClose,
  onSaveUser,
  onOpenOrder,
}: {
  user: AdminCustomer;
  orders: AdminOrder[];
  onClose: () => void;
  onSaveUser: (user: AdminCustomer) => void;
  onOpenOrder: (orderId: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<AdminCustomer>({ ...user });

  const userOrders = orders.filter((order) => order.userId === user.id);

  return (
    <DrawerShell
      isOpen
      onClose={onClose}
      title={user.name}
      subtitle={`Customer since ${user.joinedDate}`}
    >
      <div className="space-y-6">
        <div className="p-5 border border-[#EAEAEA] rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B6B6B]">
              Customer Details
            </h4>
            {!editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#141414] hover:underline cursor-pointer"
              >
                <Edit2 className="w-3 h-3" /> Edit
              </button>
            )}
          </div>

          {editing ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSaveUser(form);
                setEditing(false);
              }}
              className="space-y-3"
            >
              <div>
                <label className="block text-[11px] text-[#6B6B6B] mb-1">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#6B6B6B] mb-1">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#6B6B6B] mb-1">Phone</label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#6B6B6B] mb-1">
                  Shipping Address
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#6B6B6B] mb-1">
                  Account Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value as CustomerStatus })
                  }
                  className="w-full px-3 py-2 text-xs border border-[#EAEAEA] rounded-md bg-white outline-none focus:border-[#141414]"
                >
                  <option value="Active">Active</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setForm({ ...user });
                    setEditing(false);
                  }}
                  className="px-3 py-1.5 text-xs border border-[#EAEAEA] rounded-md cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs bg-[#141414] text-white rounded-md cursor-pointer"
                >
                  Save Details
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center gap-2 text-[#141414]">
                <Mail className="w-3.5 h-3.5 text-[#6B6B6B]" /> {user.email}
              </div>
              <div className="flex items-center gap-2 text-[#141414]">
                <Phone className="w-3.5 h-3.5 text-[#6B6B6B]" /> {user.phone}
              </div>
              <div className="flex items-start gap-2 text-[#141414]">
                <MapPin className="w-3.5 h-3.5 text-[#6B6B6B] mt-0.5 shrink-0" />{" "}
                {user.address}
              </div>
              <div className="pt-2">
                <AdminStatusBadge status={user.status} />
              </div>
            </div>
          )}
        </div>

        {/* User Order History */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] mb-3">
            Order History ({userOrders.length})
          </h4>
          {userOrders.length === 0 ? (
            <p className="text-xs text-[#6B6B6B] p-4 border border-dashed border-[#EAEAEA] rounded-lg">
              No orders placed yet.
            </p>
          ) : (
            <div className="border border-[#EAEAEA] rounded-lg divide-y divide-[#EAEAEA]">
              {userOrders.map((order) => (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => onOpenOrder(order.id)}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-[#FAFAFA] transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-medium text-[#141414]">#{order.id}</p>
                    <p className="text-[11px] text-[#6B6B6B]">{order.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium">
                      {formatAdminCurrency(order.total)}
                    </span>
                    <AdminStatusBadge status={order.status} />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </DrawerShell>
  );
}
