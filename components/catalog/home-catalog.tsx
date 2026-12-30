"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, SIZES } from "@/lib/constants/store";
import type {
  CategoryFilter,
  Product,
  ProductSize,
  SortOption,
} from "@/lib/types/commerce";
import { SafeImage } from "@/components/ui/safe-image";
import { ProductCard } from "@/components/catalog/product-card";

interface HomeCatalogProps {
  topProducts: Product[];
  allProducts: Product[];
}

function isValidCategory(value: string | null): value is CategoryFilter {
  return value !== null && (CATEGORIES as readonly string[]).includes(value);
}

export function HomeCatalog({ topProducts, allProducts }: HomeCatalogProps) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [categoryOverride, setCategoryOverride] = useState<{
    forParam: string | null;
    value: CategoryFilter;
  } | null>(null);
  const [sizeFilter, setSizeFilter] = useState<ProductSize | "">("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryFilter: CategoryFilter =
    categoryOverride && categoryOverride.forParam === categoryParam
      ? categoryOverride.value
      : isValidCategory(categoryParam)
        ? categoryParam
        : "All";

  const setCategoryFilter = (value: CategoryFilter) => {
    setCategoryOverride({ forParam: categoryParam, value });
  };

  let filteredProducts = [...allProducts];

  if (categoryFilter !== "All") {
    filteredProducts = filteredProducts.filter((p) => p.category === categoryFilter);
  }
  if (sizeFilter) {
    filteredProducts = filteredProducts.filter((p) => p.sizes.includes(sizeFilter));
  }
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }
  if (sortBy === "low") filteredProducts.sort((a, b) => a.price - b.price);
  if (sortBy === "high") filteredProducts.sort((a, b) => b.price - a.price);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Editorial Hero */}
      <section className="border-b border-[#E5E2DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B665E]">
              Autumn / Winter Collection
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#111111] font-normal">
              Quiet silhouettes, tailored to endure.
            </h1>
            <p className="text-sm sm:text-base text-[#6B665E] leading-relaxed max-w-md">
              A restrained wardrobe of virgin wool outerwear, fine merino knitwear, and
              everyday cotton essentials designed for longevity.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("all-products")}
                className="px-7 py-3.5 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#2A2A2A] transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                Explore Collection <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("top-products")}
                className="px-6 py-3.5 border border-[#111111] text-[#111111] text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
              >
                Top Products
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden border border-[#E5E2DC] rounded-[2px] bg-[#EFECE6]">
              <SafeImage
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80"
                alt="Editorial Knitwear"
                priority
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="w-full h-full hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden border border-[#E5E2DC] rounded-[2px] bg-[#EFECE6] mt-8">
              <SafeImage
                src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80"
                alt="Tailored Wool Overcoat"
                priority
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="w-full h-full hover:scale-[1.03] transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Top Products Section */}
      <section
        id="top-products"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 scroll-mt-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B665E]">
              Curated Edit
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#111111] mt-1">
              Top Products
            </h2>
          </div>
          <p className="text-xs text-[#6B665E] max-w-xs">
            Our most sought-after garments, replenished seasonally in limited runs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {topProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* All Products with Filters */}
      <section
        id="all-products"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-t border-[#E5E2DC] scroll-mt-16"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B665E]">
              Full Catalog
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#111111] mt-1">
              All Products
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#6B665E] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search garments..."
                aria-label="Search garments"
                className="pl-9 pr-3 py-2 text-xs bg-white border border-[#E5E2DC] rounded-[2px] w-48 sm:w-56 focus:border-[#111111] outline-none"
              />
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="appearance-none pl-3 pr-8 py-2 text-xs bg-white border border-[#E5E2DC] rounded-[2px] focus:border-[#111111] outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B665E] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Category Tabs + Size Chips */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E5E2DC]">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-1.5 text-xs uppercase tracking-[0.12em] rounded-[2px] border transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-[#111111] text-white border-[#111111]"
                    : "bg-transparent text-[#6B665E] border-[#E5E2DC] hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] uppercase tracking-wider text-[#6B665E] mr-1 flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3" /> Size:
            </span>
            {SIZES.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSizeFilter(sizeFilter === sz ? "" : sz)}
                className={`w-8 h-8 text-[11px] rounded-[2px] border transition-colors cursor-pointer ${
                  sizeFilter === sz
                    ? "bg-[#111111] text-white border-[#111111]"
                    : "bg-white text-[#111111] border-[#E5E2DC] hover:border-[#111111]"
                }`}
              >
                {sz}
              </button>
            ))}
            {(categoryFilter !== "All" || sizeFilter || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setCategoryFilter("All");
                  setSizeFilter("");
                  setSearchQuery("");
                }}
                className="text-[11px] underline text-[#6B665E] hover:text-[#111111] ml-2 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-[#E5E2DC] bg-white rounded-[2px]">
            <p className="font-serif text-2xl text-[#111111]">
              No garments match your filter
            </p>
            <p className="text-xs text-[#6B665E] mt-2">
              Try resetting your search or selecting a different category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
