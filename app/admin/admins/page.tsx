import type { Metadata } from "next";
import { AdminsRolesSection } from "@/components/admin/sections/admins-roles-section";

export const metadata: Metadata = {
  title: "Admins & Roles",
  description: "Manage admin team members, custom roles, and module-level permissions.",
};

export default function AdminTeamRolesPage() {
  return <AdminsRolesSection />;
}
