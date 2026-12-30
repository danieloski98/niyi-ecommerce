import type { CategoryFilter, ProductSize } from "@/lib/types/commerce";

export const STORE_NAME = "Atelier Noir";
export const FREE_SHIPPING_THRESHOLD = 250;
export const STANDARD_SHIPPING_FEE = 18;
export const TAX_RATE = 0.05;

export const PROMO_CODES: Record<string, { discountRate: number; label: string }> = {
  ATELIER10: {
    discountRate: 0.1,
    label: "ATELIER10 (−10%)",
  },
};

export const CATEGORIES: readonly CategoryFilter[] = [
  "All",
  "Outerwear",
  "Knitwear",
  "Trousers",
  "Essentials",
] as const;

export const SIZES: readonly ProductSize[] = ["XS", "S", "M", "L", "XL"] as const;

export const COLOR_HEX: Record<string, string> = {
  Obsidian: "#181818",
  Oat: "#DFD7C8",
  Espresso: "#4A3728",
  Slate: "#5B646D",
  Chalk: "#F2F0EB",
  Olive: "#4E5745",
  Camel: "#B79772",
  Charcoal: "#363636",
};
