"use client";

import { useEffect } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Toast } from "@/components/layout/toast";
import { AddressModal } from "@/components/ui/address-modal";
import { useStore } from "@/lib/store/use-store";

export function StorefrontShell({ children }: { children: React.ReactNode }) {
  const addressModalOpen = useStore((state) => state.addressModalOpen);
  const editingAddress = useStore((state) => state.editingAddress);
  const closeAddressModal = useStore((state) => state.closeAddressModal);
  const saveAddress = useStore((state) => state.saveAddress);

  useEffect(() => {
    void useStore.persist.rehydrate();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#111111] font-sans selection:bg-[#111111] selection:text-white">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />

      <AddressModal
        isOpen={addressModalOpen}
        onClose={closeAddressModal}
        onSave={saveAddress}
        initialData={editingAddress}
      />

      <Toast />
    </div>
  );
}
