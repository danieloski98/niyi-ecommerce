import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description: "Review your selected garments and proceed to checkout.",
};

export default function CartPage() {
  return <CartView />;
}
