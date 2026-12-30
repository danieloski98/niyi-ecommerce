import { Suspense } from "react";
import { getAllProducts, getTopProducts } from "@/lib/data/products";
import { HomeCatalog } from "@/components/catalog/home-catalog";

export default function HomePage() {
  const topProducts = getTopProducts();
  const allProducts = getAllProducts();

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6]" />}>
      <HomeCatalog topProducts={topProducts} allProducts={allProducts} />
    </Suspense>
  );
}
