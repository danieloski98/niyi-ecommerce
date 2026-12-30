import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
  TAX_RATE,
} from "@/lib/constants/store";
import type { CartItem, CartTotals, Product, ProductSize } from "@/lib/types/commerce";

export function formatCurrency(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export function buildSku(productId: string, color: string, size: ProductSize): string {
  return `AN-${productId.toUpperCase()}-${color.slice(0, 3).toUpperCase()}-${size}`;
}

export function getVariantStock(
  product: Product,
  color: string,
  size: ProductSize
): number {
  return product.stockMap[`${color}-${size}`] ?? 0;
}

export function calculateCartTotals(
  cart: CartItem[],
  appliedPromoCode: string | null
): CartTotals {
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const promo = appliedPromoCode ? PROMO_CODES[appliedPromoCode] : undefined;
  const discount = promo ? Math.round(subtotal * promo.discountRate) : 0;
  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const tax = Math.round((subtotal - discount) * TAX_RATE);
  const total = Math.max(0, subtotal - discount + shippingFee + tax);

  return {
    itemCount,
    subtotal,
    discount,
    shippingFee,
    tax,
    total,
  };
}

export function formatOrderDate(date: Date = new Date()): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
