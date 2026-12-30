"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";
import { COLOR_HEX } from "@/lib/constants/store";
import { useStore } from "@/lib/store/use-store";
import type { Product, ProductSize } from "@/lib/types/commerce";
import { buildSku, formatCurrency, getVariantStock } from "@/lib/utils/format";
import { SafeImage } from "@/components/ui/safe-image";
import { ProductCard } from "@/components/catalog/product-card";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const addToCart = useStore((state) => state.addToCart);

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    product.sizes.includes("M") ? "M" : product.sizes[0]
  );
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>("fabric");

  const stockCount = getVariantStock(product, selectedColor, selectedSize);
  const sku = buildSku(product.id, selectedColor, selectedSize);

  const handleSelectColor = (color: string) => {
    setSelectedColor(color);
    const nextStock = getVariantStock(product, color, selectedSize);
    if (nextStock > 0 && qty > nextStock) {
      setQty(nextStock);
    }
  };

  const handleSelectSize = (size: ProductSize) => {
    setSelectedSize(size);
    const nextStock = getVariantStock(product, selectedColor, size);
    if (nextStock > 0 && qty > nextStock) {
      setQty(nextStock);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#6B665E] hover:text-[#111111] mb-8 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`w-16 sm:w-20 aspect-[3/4] shrink-0 overflow-hidden rounded-[2px] border transition-colors cursor-pointer ${
                  activeImage === idx
                    ? "border-[#111111]"
                    : "border-[#E5E2DC] opacity-75 hover:opacity-100"
                }`}
              >
                <SafeImage
                  src={img}
                  alt={`${product.name} ${idx + 1}`}
                  sizes="80px"
                  className="w-full h-full"
                />
              </button>
            ))}
          </div>

          <div className="flex-1 aspect-[3/4] overflow-hidden border border-[#E5E2DC] bg-[#EFECE6] rounded-[2px]">
            <SafeImage
              src={product.images[activeImage]}
              alt={product.name}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Right: Details & Variant Selector */}
        <div className="lg:col-span-5 flex flex-col">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B665E]">
            {product.category}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#111111] mt-1">
            {product.name}
          </h1>
          <p className="text-lg font-medium text-[#111111] mt-3">
            {formatCurrency(product.price)}
          </p>

          <p className="text-sm text-[#6B665E] leading-relaxed mt-5 pb-6 border-b border-[#E5E2DC]">
            {product.description}
          </p>

          {/* Color Swatches */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="uppercase tracking-[0.14em] text-[#6B665E]">Color</span>
              <span className="font-medium text-[#111111]">{selectedColor}</span>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleSelectColor(color)}
                  className={`w-9 h-9 rounded-full p-0.5 border transition-colors cursor-pointer ${
                    selectedColor === color
                      ? "border-[#111111]"
                      : "border-transparent hover:border-[#C7C3BA]"
                  }`}
                  title={color}
                  aria-label={`Select color ${color}`}
                >
                  <span
                    className="block w-full h-full rounded-full border border-[#D8D4CC]"
                    style={{ backgroundColor: COLOR_HEX[color] || "#888888" }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="uppercase tracking-[0.14em] text-[#6B665E]">Size</span>
              <span className="text-[#6B665E]">True to size</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.sizes.map((size) => {
                const szStock = getVariantStock(product, selectedColor, size);
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => handleSelectSize(size)}
                    className={`py-2.5 text-xs uppercase tracking-wider rounded-[2px] border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#111111] text-white border-[#111111]"
                        : szStock === 0
                          ? "bg-[#F4F2EE] text-[#A39E96] border-[#E5E2DC] line-through"
                          : "bg-white text-[#111111] border-[#E5E2DC] hover:border-[#111111]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SKU & Live Stock Indicator */}
          <div className="mt-5 flex items-center justify-between text-xs py-3 border-y border-[#E5E2DC]">
            <span className="text-[#6B665E]">
              SKU: <strong className="font-normal text-[#111111]">{sku}</strong>
            </span>
            {stockCount === 0 ? (
              <span className="text-[#8C4A32] font-medium">Out of stock</span>
            ) : stockCount <= 4 ? (
              <span className="text-[#8C4A32] font-medium">
                Low stock — {stockCount} left
              </span>
            ) : (
              <span className="text-[#2F4F3E] font-medium">
                In stock — {stockCount} available
              </span>
            )}
          </div>

          {/* Quantity & Add to Bag */}
          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center border border-[#E5E2DC] bg-white rounded-[2px] h-12">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-10 h-full flex items-center justify-center text-[#6B665E] hover:text-[#111111] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(Math.max(1, stockCount), q + 1))}
                className="w-10 h-full flex items-center justify-center text-[#6B665E] hover:text-[#111111] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              disabled={stockCount === 0}
              onClick={() => addToCart(product, selectedColor, selectedSize, qty)}
              className="flex-1 h-12 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] rounded-[2px] hover:bg-[#2A2A2A] disabled:bg-[#C7C3BA] disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {stockCount === 0
                ? "Sold Out"
                : `Add to Bag — ${formatCurrency(product.price * qty)}`}
            </button>
          </div>

          {/* Accordions */}
          <div className="mt-8 border-t border-[#E5E2DC] divide-y divide-[#E5E2DC]">
            {[
              { id: "fabric", title: "Fabric & Care", content: product.fabric },
              { id: "shipping", title: "Shipping & Returns", content: product.shipping },
            ].map((item) => (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === item.id ? "" : item.id)
                  }
                  className="w-full py-4 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[#111111] cursor-pointer"
                >
                  <span>{item.title}</span>
                  {openAccordion === item.id ? (
                    <ChevronUp className="w-4 h-4 text-[#6B665E]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#6B665E]" />
                  )}
                </button>
                {openAccordion === item.id && (
                  <p className="pb-4 text-sm text-[#6B665E] leading-relaxed">
                    {item.content}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-20 pt-14 border-t border-[#E5E2DC]">
        <h2 className="font-serif text-3xl text-[#111111] mb-8">
          Complete the Wardrobe
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
