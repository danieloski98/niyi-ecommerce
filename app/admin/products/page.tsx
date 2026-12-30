import type { Metadata } from "next";
import { ProductsSection } from "@/components/admin/sections/products-section";

export const metadata: Metadata = {
  title: "Products",
  description: "Manage catalog inventory, variant stock levels, pricing, and visibility.",
};

export default function AdminProductsPage() {
  return <ProductsSection />;
}
