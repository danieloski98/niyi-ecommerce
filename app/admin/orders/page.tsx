import type { Metadata } from "next";
import { OrdersSection } from "@/components/admin/sections/orders-section";

export const metadata: Metadata = {
  title: "Orders",
  description: "Track customer orders, update fulfillment status, and manage courier tracking.",
};

export default function AdminOrdersPage() {
  return <OrdersSection />;
}
