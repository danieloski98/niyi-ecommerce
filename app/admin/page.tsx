import type { Metadata } from "next";
import { OverviewSection } from "@/components/admin/sections/overview-section";

export const metadata: Metadata = {
  title: "Overview",
  description: "Sales performance, inventory alerts, and recent orders overview.",
};

export default function AdminOverviewPage() {
  return <OverviewSection />;
}
