"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store/use-store";
import { formatCurrency } from "@/lib/utils/format";
import { SafeImage } from "@/components/ui/safe-image";
import { StatusPill } from "@/components/ui/status-pill";

export function OrderConfirmationView() {
  const searchParams = useSearchParams();
  const orderParam = searchParams.get("order");

  const orders = useStore((state) => state.orders);
  const latestOrderId = useStore((state) => state.latestOrderId);
  const email = useStore((state) => state.userProfile.email);

  const order =
    orders.find((item) => item.id === orderParam) ??
    orders.find((item) => item.id === latestOrderId) ??
    orders[0];

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#111111]">No order found</h1>
        <p className="text-sm text-[#6B665E] mt-2">
          Browse our catalog to place your first Atelier Noir order.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 px-8 py-3 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#2A2A2A] transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="bg-white border border-[#E5E2DC] rounded-[3px] p-8 sm:p-12 text-center">
        <div className="w-12 h-12 rounded-full bg-[#EFF4F1] border border-[#D3E0D8] text-[#2F4F3E] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6 stroke-[1.5]" />
        </div>

        <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B665E] mt-5">
          Order Confirmed
        </p>
        <h1 className="font-serif text-4xl text-[#111111] mt-1">
          Thank you for your order
        </h1>
        <p className="text-sm text-[#6B665E] mt-3 max-w-md mx-auto leading-relaxed">
          We have received order{" "}
          <strong className="text-[#111111] font-medium">#{order.id}</strong>. A
          confirmation receipt has been sent to{" "}
          <span className="text-[#111111]">{email}</span>.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left border-y border-[#E5E2DC] py-6 text-xs">
          <div>
            <p className="uppercase tracking-wider text-[#6B665E] mb-1.5">
              Shipping To
            </p>
            <p className="text-[#111111] font-medium">
              {order.addressSnapshot.fullName}
            </p>
            <p className="text-[#6B665E] mt-0.5">{order.addressSnapshot.street}</p>
            <p className="text-[#6B665E]">{order.addressSnapshot.cityState}</p>
            <p className="text-[#6B665E]">{order.addressSnapshot.country}</p>
          </div>
          <div>
            <p className="uppercase tracking-wider text-[#6B665E] mb-1.5">
              Estimated Delivery
            </p>
            <p className="text-[#111111] font-medium">Jan 3 – Jan 6, 2027</p>
            <p className="text-[#6B665E] mt-1">Standard Express Courier</p>
            <div className="mt-2">
              <StatusPill status={order.status} />
            </div>
          </div>
        </div>

        {/* Items Snapshot */}
        <div className="divide-y divide-[#E5E2DC] text-left">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-4 flex items-center gap-4 text-xs">
              <SafeImage
                src={item.image}
                alt={item.name}
                sizes="56px"
                className="w-14 h-[72px] rounded-[2px] border border-[#E5E2DC] shrink-0"
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-[#111111]">{item.name}</p>
                <p className="text-[#6B665E] mt-0.5">
                  {item.color} · Size {item.size} · Qty {item.qty}
                </p>
              </div>
              <span className="text-sm font-medium text-[#111111]">
                {formatCurrency(item.price * item.qty)}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#E5E2DC] flex justify-between text-base font-medium text-[#111111]">
          <span>Total Paid</span>
          <span>{formatCurrency(order.total)}</span>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/profile?tab=orders"
            className="w-full sm:w-auto px-7 py-3 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#2A2A2A] transition-colors text-center"
          >
            View Order in Profile
          </Link>
          <Link
            href="/"
            className="w-full sm:w-auto px-7 py-3 border border-[#111111] text-[#111111] text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#111111] hover:text-white transition-colors text-center"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
