"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import { FREE_SHIPPING_THRESHOLD, PROMO_CODES } from "@/lib/constants/store";
import { useStore } from "@/lib/store/use-store";
import { calculateCartTotals, formatCurrency } from "@/lib/utils/format";
import { SafeImage } from "@/components/ui/safe-image";

export function CartView() {
  const cart = useStore((state) => state.cart);
  const appliedPromoCode = useStore((state) => state.appliedPromoCode);
  const updateCartQty = useStore((state) => state.updateCartQty);
  const removeCartItem = useStore((state) => state.removeCartItem);
  const applyPromoCode = useStore((state) => state.applyPromoCode);
  const removePromoCode = useStore((state) => state.removePromoCode);

  const [promoInput, setPromoInput] = useState("");

  const { subtotal, discount, shippingFee, tax, total } = calculateCartTotals(
    cart,
    appliedPromoCode
  );

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
        <ShoppingBag className="w-8 h-8 text-[#6B665E] mx-auto stroke-[1.2]" />
        <h1 className="font-serif text-4xl text-[#111111] mt-4">Your bag is empty</h1>
        <p className="text-sm text-[#6B665E] mt-2">
          Explore our latest collection of tailored outerwear and knitwear essentials.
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="mb-10">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B665E]">
          Review Order
        </p>
        <h1 className="font-serif text-4xl text-[#111111] mt-1">Shopping Bag</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Items */}
        <div className="lg:col-span-8 divide-y divide-[#E5E2DC] border-t border-b border-[#E5E2DC]">
          {cart.map((item) => (
            <div key={item.key} className="py-6 flex gap-5">
              <Link
                href={`/products/${item.productSlug}`}
                className="w-24 sm:w-28 aspect-[3/4] shrink-0 overflow-hidden border border-[#E5E2DC] bg-[#EFECE6] rounded-[2px]"
              >
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  sizes="112px"
                  className="w-full h-full hover:scale-[1.03] transition-transform duration-500"
                />
              </Link>

              <div className="flex-1 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      href={`/products/${item.productSlug}`}
                      className="text-base font-medium text-[#111111] hover:underline underline-offset-4"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-[#6B665E] mt-1">
                      Color: {item.color} <span className="mx-1.5">·</span> Size:{" "}
                      {item.size}
                    </p>
                    <p className="text-xs text-[#6B665E] mt-0.5">
                      {formatCurrency(item.price)} each
                    </p>
                  </div>
                  <p className="text-sm font-medium text-[#111111]">
                    {formatCurrency(item.price * item.qty)}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-[#E5E2DC] bg-white rounded-[2px] h-9">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, -1)}
                      className="w-8 h-full flex items-center justify-center text-[#6B665E] hover:text-[#111111] cursor-pointer"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-7 text-center text-xs">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.key, 1)}
                      className="w-8 h-full flex items-center justify-center text-[#6B665E] hover:text-[#111111] cursor-pointer"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeCartItem(item.key)}
                    className="inline-flex items-center gap-1 text-xs text-[#6B665E] hover:text-[#8C4A32] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-[#E5E2DC] rounded-[3px] p-6 sm:p-7 sticky top-24">
            <h2 className="font-serif text-2xl text-[#111111] pb-4 border-b border-[#E5E2DC]">
              Order Summary
            </h2>

            {/* Promo code */}
            <div className="mt-5">
              <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-2">
                Promo Code
              </label>
              {appliedPromoCode ? (
                <div className="flex items-center justify-between px-3 py-2 bg-[#EFF4F1] border border-[#D3E0D8] rounded-[2px] text-xs text-[#2F4F3E]">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />{" "}
                    {PROMO_CODES[appliedPromoCode]?.label ?? appliedPromoCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      removePromoCode();
                      setPromoInput("");
                    }}
                    className="underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Try ATELIER10"
                    className="flex-1 px-3 py-2 text-xs bg-[#FAF9F6] border border-[#E5E2DC] rounded-[2px] focus:border-[#111111] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => applyPromoCode(promoInput)}
                    className="px-4 py-2 text-xs uppercase tracking-wider border border-[#111111] text-[#111111] rounded-[2px] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-3 text-sm pb-5 border-b border-[#E5E2DC]">
              <div className="flex justify-between text-[#6B665E]">
                <span>Subtotal</span>
                <span className="text-[#111111]">{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#2F4F3E]">
                  <span>Discount (10%)</span>
                  <span>−{formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B665E]">
                <span>Estimated Shipping</span>
                <span className="text-[#111111]">
                  {shippingFee === 0 ? "Complimentary" : formatCurrency(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-[#6B665E]">
                <span>Estimated Tax</span>
                <span className="text-[#111111]">{formatCurrency(tax)}</span>
              </div>
            </div>

            <div className="flex justify-between items-baseline pt-5 text-base font-medium text-[#111111]">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>

            <Link
              href="/checkout/address"
              className="mt-6 w-full py-3.5 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#2A2A2A] transition-colors flex items-center justify-center gap-2"
            >
              Proceed to Checkout <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <p className="mt-4 text-[11px] text-[#6B665E] text-center flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Complimentary shipping over{" "}
              {formatCurrency(FREE_SHIPPING_THRESHOLD)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
