import Link from "next/link";
import { COLOR_HEX } from "@/lib/constants/store";
import type { Product } from "@/lib/types/commerce";
import { formatCurrency } from "@/lib/utils/format";
import { SafeImage } from "@/components/ui/safe-image";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group text-left flex flex-col bg-transparent focus:outline-none"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#E5E2DC] bg-[#EFECE6] rounded-[2px]">
        <SafeImage
          src={product.images[0]}
          alt={product.name}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="w-full h-full group-hover:scale-[1.03] transition-transform duration-700"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] bg-[#FAF9F6]/95 text-[#111111] border border-[#E5E2DC] rounded-[2px]">
            {product.badge}
          </span>
        )}
      </div>

      <div className="pt-3.5 flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#6B665E]">
            {product.category}
          </p>
          <h3 className="text-sm font-medium text-[#111111] mt-0.5 group-hover:underline underline-offset-4">
            {product.name}
          </h3>
        </div>
        <span className="text-sm text-[#111111] font-medium whitespace-nowrap">
          {formatCurrency(product.price)}
        </span>
      </div>

      <div className="flex items-center gap-1.5 mt-2">
        {product.colors.map((color) => (
          <span
            key={color}
            title={color}
            className="w-3 h-3 rounded-full border border-[#D4D0C8]"
            style={{ backgroundColor: COLOR_HEX[color] || "#999999" }}
          />
        ))}
      </div>
    </Link>
  );
}
