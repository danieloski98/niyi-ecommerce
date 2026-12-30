import type { Metadata } from "next";
import { UsersSection } from "@/components/admin/sections/users-section";

export const metadata: Metadata = {
  title: "Users",
  description: "View customer profiles, lifetime spend, account status, and order history.",
};

export default function AdminUsersPage() {
  return <UsersSection />;
}
