import type { ProductCategory } from "@/lib/types/commerce";

export type AdminOrderStatus =
  | "Pending"
  | "Paid"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export type TimelineStep = Exclude<AdminOrderStatus, "Cancelled">;

export type StockState = "In Stock" | "Low Stock" | "Out of Stock";

export type CustomerStatus = "Active" | "Suspended";

export type AdminMemberStatus = "Active" | "Inactive";

export interface PermissionModule {
  module: string;
  actions: string[];
}

export interface AdminRole {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  isSystem: boolean;
}

export interface AdminMember {
  id: string;
  name: string;
  email: string;
  roleId: string;
  status: AdminMemberStatus;
  lastActive: string;
}

export interface AdminProductVariant {
  id: string;
  sku: string;
  color: string;
  size: string;
  stock: number;
}

export interface AdminProduct {
  id: string;
  name: string;
  category: ProductCategory;
  basePrice: number;
  isActive: boolean;
  swatch: string;
  variants: AdminProductVariant[];
}

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  joinedDate: string;
  status: CustomerStatus;
}

export interface AdminOrderItem {
  name: string;
  variant: string;
  qty: number;
  price: number;
}

export interface AdminOrder {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  date: string;
  status: AdminOrderStatus;
  trackingNumber: string;
  subtotal: number;
  shipping: number;
  total: number;
  items: AdminOrderItem[];
}

export interface MonthlySalesPoint {
  month: string;
  sales: number;
  orders: number;
}
