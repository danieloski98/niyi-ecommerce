import type { Metadata } from "next";
import { AddressSelectionView } from "@/components/checkout/address-selection-view";

export const metadata: Metadata = {
  title: "Shipping Address",
  description: "Select or add a delivery address to complete your order.",
};

export default function CheckoutAddressPage() {
  return <AddressSelectionView />;
}
