"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit2, MapPin, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store/use-store";
import { calculateCartTotals, formatCurrency } from "@/lib/utils/format";
import { SafeImage } from "@/components/ui/safe-image";

export function AddressSelectionView() {
  const router = useRouter();
  const addresses = useStore((state) => state.addresses);
  const selectedAddressId = useStore((state) => state.selectedAddressId);
  const selectAddress = useStore((state) => state.selectAddress);
  const openCreateAddressModal = useStore((state) => state.openCreateAddressModal);
  const openEditAddressModal = useStore((state) => state.openEditAddressModal);
  const deleteAddress = useStore((state) => state.deleteAddress);
  const cart = useStore((state) => state.cart);
  const appliedPromoCode = useStore((state) => state.appliedPromoCode);
  const placeOrder = useStore((state) => state.placeOrder);

  const { itemCount, subtotal, discount, shippingFee, tax, total } =
    calculateCartTotals(cart, appliedPromoCode);

  const handlePlaceOrder = () => {
    const created = placeOrder();
    if (created) {
      router.push(`/checkout/confirmation?order=${encodeURIComponent(created.id)}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-3 sm:gap-6 text-[11px] uppercase tracking-[0.16em] mb-12">
        <Link href="/cart" className="text-[#6B665E] hover:text-[#111111]">
          1. Bag
        </Link>
        <span className="w-8 h-px bg-[#E5E2DC]" />
        <span className="text-[#111111] font-semibold">2. Shipping Address</span>
        <span className="w-8 h-px bg-[#E5E2DC]" />
        <span className="text-[#A39E96]">3. Confirmation</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Saved Address Cards */}
        <div className="lg:col-span-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#111111]">
                Select Shipping Address
              </h1>
              <p className="text-sm text-[#6B665E] mt-1">
                Choose a saved address or add a new delivery location.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateAddressModal}
              className="px-5 py-2.5 bg-[#111111] text-white text-xs uppercase tracking-[0.14em] rounded-[2px] hover:bg-[#2A2A2A] inline-flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add New Address
            </button>
          </div>

          {addresses.length === 0 ? (
            <div className="p-12 border border-dashed border-[#E5E2DC] bg-white rounded-[3px] text-center">
              <MapPin className="w-6 h-6 text-[#6B665E] mx-auto stroke-[1.4]" />
              <p className="font-serif text-2xl mt-3">No saved addresses yet</p>
              <button
                type="button"
                onClick={openCreateAddressModal}
                className="mt-4 px-6 py-2.5 border border-[#111111] text-xs uppercase tracking-widest rounded-[2px] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                + Add Address
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((addr) => {
                const isSelected = selectedAddressId === addr.id;
                return (
                  <div
                    key={addr.id}
                    onClick={() => selectAddress(addr.id)}
                    role="radio"
                    aria-checked={isSelected}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        selectAddress(addr.id);
                      }
                    }}
                    className={`cursor-pointer p-5 bg-white border rounded-[3px] transition-colors flex flex-col justify-between ${
                      isSelected
                        ? "border-[#111111] ring-1 ring-[#111111]"
                        : "border-[#E5E2DC] hover:border-[#9E9990]"
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected ? "border-[#111111]" : "border-[#BDB8AE]"
                            }`}
                          >
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-[#111111]" />
                            )}
                          </span>
                          <span className="text-sm font-medium text-[#111111]">
                            {addr.fullName}
                          </span>
                        </div>
                        {addr.isDefault && (
                          <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#EFF4F1] text-[#2F4F3E] border border-[#D3E0D8] rounded-[2px]">
                            Default
                          </span>
                        )}
                      </div>

                      <div className="mt-3 pl-6 text-xs text-[#6B665E] leading-relaxed space-y-0.5">
                        <p>
                          {addr.street}
                          {addr.apt ? `, ${addr.apt}` : ""}
                        </p>
                        <p>
                          {addr.city}
                          {addr.state ? `, ${addr.state}` : ""} {addr.postalCode}
                        </p>
                        <p>{addr.country}</p>
                        <p className="pt-1 text-[#111111]">{addr.phone}</p>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#E5E2DC] pl-6 flex items-center gap-4 text-xs">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openEditAddressModal(addr);
                        }}
                        className="inline-flex items-center gap-1 text-[#111111] hover:underline cursor-pointer"
                      >
                        <Edit2 className="w-3 h-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteAddress(addr.id);
                        }}
                        className="inline-flex items-center gap-1 text-[#6B665E] hover:text-[#8C4A32] cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Compact Order Summary */}
        <div className="lg:col-span-4">
          <div className="bg-white border border-[#E5E2DC] rounded-[3px] p-6 sticky top-24">
            <h2 className="font-serif text-2xl text-[#111111] pb-4 border-b border-[#E5E2DC]">
              Summary ({itemCount})
            </h2>

            {cart.length === 0 ? (
              <div className="py-6 text-center text-xs text-[#6B665E]">
                <p>Your bag is currently empty.</p>
                <Link
                  href="/"
                  className="inline-block mt-3 text-[#111111] underline underline-offset-2"
                >
                  Return to catalog
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-[#E5E2DC] max-h-60 overflow-y-auto my-3">
                {cart.map((item) => (
                  <div key={item.key} className="py-3 flex items-center gap-3 text-xs">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      sizes="48px"
                      className="w-12 h-16 rounded-[2px] border border-[#E5E2DC] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[#111111] font-medium truncate">{item.name}</p>
                      <p className="text-[#6B665E] mt-0.5">
                        {item.color} / {item.size} × {item.qty}
                      </p>
                    </div>
                    <span className="text-[#111111] font-medium">
                      {formatCurrency(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-2.5 text-xs pt-4 border-t border-[#E5E2DC]">
              <div className="flex justify-between text-[#6B665E]">
                <span>Subtotal</span>
                <span className="text-[#111111]">{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#2F4F3E]">
                  <span>Discount</span>
                  <span>−{formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B665E]">
                <span>Shipping</span>
                <span className="text-[#111111]">
                  {shippingFee === 0 ? "Complimentary" : formatCurrency(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-[#6B665E]">
                <span>Tax</span>
                <span className="text-[#111111]">{formatCurrency(tax)}</span>
              </div>
            </div>

            <div className="flex justify-between pt-4 mt-4 border-t border-[#E5E2DC] text-base font-medium">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={addresses.length === 0 || cart.length === 0}
              className="mt-6 w-full py-3.5 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#2A2A2A] disabled:bg-[#C7C3BA] disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
