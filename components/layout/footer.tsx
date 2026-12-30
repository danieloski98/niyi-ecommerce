"use client";

import Link from "next/link";
import { useStore } from "@/lib/store/use-store";
import { STORE_NAME } from "@/lib/constants/store";

export function Footer() {
  const cart = useStore((state) => state.cart);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <footer className="border-t border-[#E5E2DC] bg-[#FAF9F6] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link
            href="/"
            className="font-serif text-xl tracking-[0.16em] uppercase text-[#111111]"
          >
            {STORE_NAME}
          </Link>
          <p className="text-sm text-[#6B665E] mt-3 max-w-sm leading-relaxed">
            Thoughtfully tailored essentials crafted from natural fibers in restrained,
            enduring silhouettes.
          </p>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.16em] text-[#111111] font-medium mb-4">
            Client Care
          </h4>
          <ul className="space-y-2.5 text-sm text-[#6B665E]">
            <li>
              <Link href="/" className="hover:text-[#111111] transition-colors">
                Catalog
              </Link>
            </li>
            <li>
              <Link
                href="/profile?tab=orders"
                className="hover:text-[#111111] transition-colors"
              >
                Order Tracking
              </Link>
            </li>
            <li>
              <Link
                href="/checkout/address"
                className="hover:text-[#111111] transition-colors"
              >
                Shipping &amp; Addresses
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] uppercase tracking-[0.16em] text-[#111111] font-medium mb-4">
            Account
          </h4>
          <ul className="space-y-2.5 text-sm text-[#6B665E]">
            <li>
              <Link href="/login" className="hover:text-[#111111] transition-colors">
                Sign In
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-[#111111] transition-colors">
                Shopping Bag ({cartCount})
              </Link>
            </li>
            <li>
              <Link
                href="/profile?tab=details"
                className="hover:text-[#111111] transition-colors"
              >
                Profile Details
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E5E2DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B665E]">
          <span>© 2026 {STORE_NAME}. All rights reserved.</span>
          <span>Minimalist Editorial Clothing Store</span>
        </div>
      </div>
    </footer>
  );
}
