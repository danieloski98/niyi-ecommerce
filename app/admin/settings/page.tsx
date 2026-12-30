import type { Metadata } from "next";
import { SettingsPasswordSection } from "@/components/admin/sections/settings-section";

export const metadata: Metadata = {
  title: "Settings",
  description: "Update your admin console password and account security credentials.",
};

export default function AdminSettingsPage() {
  return <SettingsPasswordSection />;
}
