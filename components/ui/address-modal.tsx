"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Address, AddressInput } from "@/lib/types/commerce";

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: AddressInput) => void;
  initialData: Address | null;
}

const EMPTY_FORM: AddressInput = {
  fullName: "",
  phone: "",
  street: "",
  apt: "",
  city: "",
  state: "",
  postalCode: "",
  country: "Nigeria",
  isDefault: false,
};

function toAddressInput(address: Address | null): AddressInput {
  if (!address) return EMPTY_FORM;
  return {
    fullName: address.fullName,
    phone: address.phone,
    street: address.street,
    apt: address.apt,
    city: address.city,
    state: address.state,
    postalCode: address.postalCode,
    country: address.country,
    isDefault: address.isDefault,
  };
}

export function AddressModal({
  isOpen,
  onClose,
  onSave,
  initialData,
}: AddressModalProps) {
  if (!isOpen) return null;

  return (
    <AddressModalDialog
      key={initialData?.id ?? "new"}
      initialData={initialData}
      onClose={onClose}
      onSave={onSave}
    />
  );
}

function AddressModalDialog({
  initialData,
  onClose,
  onSave,
}: Omit<AddressModalProps, "isOpen">) {
  const [form, setForm] = useState<AddressInput>(() => toAddressInput(initialData));
  const [error, setError] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !form.fullName.trim() ||
      !form.street.trim() ||
      !form.city.trim() ||
      !form.phone.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }
    onSave(form);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="address-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E5E2DC] rounded-[3px] w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-5 border-b border-[#E5E2DC]">
          <div>
            <h2 id="address-modal-title" className="font-serif text-2xl text-[#111111]">
              {initialData ? "Edit Address" : "Add New Address"}
            </h2>
            <p className="text-xs text-[#6B665E] mt-1">
              Enter your delivery details accurately for smooth dispatch.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#6B665E] hover:text-[#111111] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="p-3 bg-[#F7EFEA] border border-[#E7D4C9] text-[#8C4A32] text-xs rounded-[2px]">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Adaeze Okafor"
                className="w-full px-3 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+234 800 000 0000"
                className="w-full px-3 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
              Street Address *
            </label>
            <input
              type="text"
              value={form.street}
              onChange={(e) => setForm({ ...form, street: e.target.value })}
              placeholder="14 Admiralty Way, Lekki Phase 1"
              className="w-full px-3 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
              Apartment, Suite, Unit (Optional)
            </label>
            <input
              type="text"
              value={form.apt}
              onChange={(e) => setForm({ ...form, apt: e.target.value })}
              placeholder="Suite 4B"
              className="w-full px-3 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
                City *
              </label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Lagos"
                className="w-full px-3 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
                State
              </label>
              <input
                type="text"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                placeholder="Lagos State"
                className="w-full px-3 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
                Postal Code
              </label>
              <input
                type="text"
                value={form.postalCode}
                onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                placeholder="105102"
                className="w-full px-3 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#6B665E] mb-1.5">
              Country
            </label>
            <input
              type="text"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className="w-full px-3 py-2.5 text-sm border border-[#E5E2DC] rounded-[2px] bg-[#FAF9F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
            />
          </div>

          <label className="flex items-center gap-2.5 pt-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
              className="w-4 h-4 accent-[#111111] rounded-[2px]"
            />
            <span className="text-sm text-[#111111]">Set as default shipping address</span>
          </label>

          <div className="flex items-center justify-end gap-3 pt-5 border-t border-[#E5E2DC]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs uppercase tracking-widest border border-[#E5E2DC] text-[#111111] hover:border-[#111111] rounded-[2px] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-xs uppercase tracking-widest bg-[#111111] text-white hover:bg-[#2A2A2A] rounded-[2px] transition-colors cursor-pointer"
            >
              {initialData ? "Save Changes" : "Save Address"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
