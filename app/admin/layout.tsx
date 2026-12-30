import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/layout/admin-shell";

export const metadata: Metadata = {
  title: {
    default: "Overview | Atelier Noir Admin",
    template: "%s | Atelier Noir Admin",
  },
  description: "Atelier Noir operations, catalog inventory, orders, and team console.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
