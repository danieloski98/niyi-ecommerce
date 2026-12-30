"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, User } from "lucide-react";
import { useStore } from "@/lib/store/use-store";
import { STORE_NAME } from "@/lib/constants/store";

export function Header() {
  const pathname = usePathname();
  const cart = useStore((state) => state.cart);
  const isLoggedIn = useStore((state) => state.isLoggedIn);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E5E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="font-serif text-xl sm:text-2xl tracking-[0.16em] uppercase text-[#111111] font-medium whitespace-nowrap"
          >
            {STORE_NAME}
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-xs uppercase tracking-[0.14em] text-[#6B665E]"
          >
            <Link
              href="/"
              className={`hover:text-[#111111] transition-colors ${
                pathname === "/" ? "text-[#111111] font-medium" : ""
              }`}
            >
              Shop
            </Link>
            <Link
              href="/#top-products"
              className="hover:text-[#111111] transition-colors"
            >
              Featured
            </Link>
            <Link
              href="/?category=Outerwear#all-products"
              className="hover:text-[#111111] transition-colors"
            >
              Outerwear
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href={isLoggedIn ? "/profile" : "/login"}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#111111] hover:text-[#6B665E] transition-colors"
          >
            <User className="w-4 h-4 stroke-[1.5]" />
            <span className="hidden sm:inline">{isLoggedIn ? "Profile" : "Sign In"}</span>
          </Link>

          <Link
            href="/cart"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#111111] hover:text-[#6B665E] transition-colors relative"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] bg-[#111111] text-white rounded-full">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
