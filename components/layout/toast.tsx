"use client";

import { Check } from "lucide-react";
import { useStore } from "@/lib/store/use-store";

export function Toast() {
  const toastMessage = useStore((state) => state.toastMessage);

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#111111] text-white px-5 py-3 rounded-[2px] text-xs tracking-wide flex items-center gap-2.5 border border-white/10 shadow-sm"
    >
      <Check className="w-3.5 h-3.5 text-[#D3E0D8] shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
}
