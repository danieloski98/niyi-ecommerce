"use client";

import { useState } from "react";
import { AlertCircle } from "lucide-react";
import {
  formatAdminCurrency,
  ORDER_STATUSES,
  TIMELINE_LABELS,
  TIMELINE_STEPS,
} from "@/lib/data/admin";
import type { AdminOrder, AdminOrderStatus } from "@/lib/types/admin";
import { DrawerShell } from "@/components/admin/ui/drawer-shell";
import { AdminStatusBadge } from "@/components/admin/ui/status-badge";

interface OrderTrackingDrawerProps {
  order: AdminOrder | null;
  onClose: () => void;
  onUpdateStatus: (orderId: string, status: AdminOrderStatus) => void;
  onUpdateTracking: (orderId: string, trackingNumber: string) => void;
}

export function OrderTrackingDrawer({
  order,
  onClose,
  onUpdateStatus,
  onUpdateTracking,
}: OrderTrackingDrawerProps) {
  if (!order) return null;

  return (
    <OrderTrackingDrawerBody
      key={`${order.id}-${order.trackingNumber}`}
      order={order}
      onClose={onClose}
      onUpdateStatus={onUpdateStatus}
      onUpdateTracking={onUpdateTracking}
    />
  );
}

function OrderTrackingDrawerBody({
  order,
  onClose,
  onUpdateStatus,
  onUpdateTracking,
}: {
  order: AdminOrder;
  onClose: () => void;
  onUpdateStatus: (orderId: string, status: AdminOrderStatus) => void;
  onUpdateTracking: (orderId: string, trackingNumber: string) => void;
}) {
  const [trackingInput, setTrackingInput] = useState(order.trackingNumber);
  const currentStepIdx =
    order.status === "Cancelled" ? -1 : TIMELINE_STEPS.indexOf(order.status);

  return (
    <DrawerShell
      isOpen
      onClose={onClose}
      title={`Order #${order.id}`}
      subtitle={`Placed on ${order.date}`}
    >
      <div className="space-y-6">
        {/* Status Selector */}
        <div className="flex items-center justify-between gap-4 p-4 bg-[#FAFAFA] border border-[#EAEAEA] rounded-lg">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#6B6B6B]">
              Current Status
            </p>
            <div className="mt-1">
              <AdminStatusBadge status={order.status} />
            </div>
          </div>
          <select
            value={order.status}
            onChange={(e) =>
              onUpdateStatus(order.id, e.target.value as AdminOrderStatus)
            }
            aria-label="Update order status"
            className="text-xs border border-[#EAEAEA] rounded-md px-3 py-2 bg-white outline-none focus:border-[#141414] cursor-pointer"
          >
            {ORDER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Tracking Timeline */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] mb-4">
            Order Tracking Timeline
          </h4>
          {order.status === "Cancelled" ? (
            <div className="p-4 bg-red-50 border border-red-200 rounded-md text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              This order has been cancelled.
            </div>
          ) : (
            <div className="space-y-4 relative pl-6 border-l border-[#EAEAEA] ml-2">
              {TIMELINE_STEPS.map((step, idx) => {
                const completed = currentStepIdx >= idx;
                return (
                  <div key={step} className="relative">
                    <span
                      className={`absolute -left-[31px] top-0.5 w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center ${
                        completed
                          ? "bg-[#141414] border-[#141414]"
                          : "bg-white border-[#D4D4D4]"
                      }`}
                    />
                    <p
                      className={`text-sm font-medium ${
                        completed ? "text-[#141414]" : "text-[#9A9A9A]"
                      }`}
                    >
                      {TIMELINE_LABELS[step]}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Tracking Number */}
        <div>
          <label className="block text-xs font-medium text-[#6B6B6B] mb-1.5">
            Courier Tracking Number
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={trackingInput}
              onChange={(e) => setTrackingInput(e.target.value)}
              placeholder="e.g. AN-DHL-883402"
              className="flex-1 px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
            />
            <button
              type="button"
              onClick={() => onUpdateTracking(order.id, trackingInput)}
              className="px-4 py-2 text-xs bg-[#141414] text-white rounded-md hover:bg-neutral-800 cursor-pointer"
            >
              Save
            </button>
          </div>
        </div>

        {/* Shipping Snapshot */}
        <div className="p-4 border border-[#EAEAEA] rounded-lg space-y-1.5 text-xs">
          <p className="font-semibold uppercase tracking-wider text-[#6B6B6B] mb-2">
            Customer &amp; Shipping
          </p>
          <p className="text-sm font-medium text-[#141414]">{order.customerName}</p>
          <p className="text-[#6B6B6B]">{order.customerEmail}</p>
          <p className="text-[#6B6B6B]">{order.customerPhone}</p>
          <p className="text-[#141414] pt-1">{order.shippingAddress}</p>
        </div>

        {/* Items */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6B6B6B] mb-3">
            Order Items
          </h4>
          <div className="border border-[#EAEAEA] rounded-lg divide-y divide-[#EAEAEA]">
            {order.items.map((item, idx) => (
              <div key={idx} className="px-4 py-3 flex items-center justify-between text-xs">
                <div>
                  <p className="font-medium text-[#141414]">{item.name}</p>
                  <p className="text-[#6B6B6B] mt-0.5">
                    {item.variant} × {item.qty}
                  </p>
                </div>
                <span className="font-medium text-[#141414]">
                  {formatAdminCurrency(item.price * item.qty)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-1.5 text-xs px-1">
            <div className="flex justify-between text-[#6B6B6B]">
              <span>Subtotal</span>
              <span>{formatAdminCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#6B6B6B]">
              <span>Shipping</span>
              <span>
                {order.shipping === 0 ? "Free" : formatAdminCurrency(order.shipping)}
              </span>
            </div>
            <div className="flex justify-between text-sm font-semibold text-[#141414] pt-2 border-t border-[#EAEAEA]">
              <span>Total</span>
              <span>{formatAdminCurrency(order.total)}</span>
            </div>
          </div>
        </div>
      </div>
    </DrawerShell>
  );
}
