export type ProductCategory = "Outerwear" | "Knitwear" | "Trousers" | "Essentials";
export type CategoryFilter = "All" | ProductCategory;
export type ProductSize = "XS" | "S" | "M" | "L" | "XL";
export type SortOption = "featured" | "low" | "high";
export type OrderStatus = "Delivered" | "Processing" | "Shipped";
export type ProfileTab = "orders" | "details" | "addresses";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  isTop: boolean;
  badge: string | null;
  description: string;
  fabric: string;
  shipping: string;
  images: string[];
  colors: string[];
  sizes: ProductSize[];
  stockMap: Record<string, number>;
}

export interface CartItem {
  key: string;
  productId: string;
  productSlug: string;
  name: string;
  color: string;
  size: ProductSize;
  price: number;
  qty: number;
  image: string;
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  apt: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export type AddressInput = Omit<Address, "id">;

export interface OrderAddressSnapshot {
  fullName: string;
  street: string;
  cityState: string;
  country: string;
  phone: string;
}

export interface OrderItem {
  name: string;
  color: string;
  size: ProductSize;
  price: number;
  qty: number;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  total: number;
  subtotal: number;
  shipping: number;
  tax: number;
  discount?: number;
  addressSnapshot: OrderAddressSnapshot;
  items: OrderItem[];
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  shippingFee: number;
  tax: number;
  total: number;
}
