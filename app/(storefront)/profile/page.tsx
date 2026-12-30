import { Suspense } from "react";
import type { Metadata } from "next";
import { ProfileView } from "@/components/profile/profile-view";

export const metadata: Metadata = {
  title: "Client Account",
  description: "Manage your order history, personal details, and saved delivery addresses.",
};

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh] bg-[#FAF9F6]" />}>
      <ProfileView />
    </Suspense>
  );
}
