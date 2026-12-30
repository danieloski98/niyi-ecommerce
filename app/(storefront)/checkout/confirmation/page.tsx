import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderConfirmationView } from "@/components/checkout/order-confirmation-view";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Your Atelier Noir order has been confirmed.",
};

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#FAF9F6]" />}>
      <OrderConfirmationView />
    </Suspense>
  );
}
