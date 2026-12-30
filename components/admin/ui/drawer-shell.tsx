"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface DrawerShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  width?: string;
}

export function DrawerShell({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  width = "max-w-xl",
}: DrawerShellProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/35 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex-1" onClick={onClose} />
      <div
        className={`bg-white border-l border-[#EAEAEA] w-full ${width} h-full flex flex-col shadow-2xl`}
      >
        <div className="flex items-start justify-between px-6 py-4 border-b border-[#EAEAEA]">
          <div>
            <h3 className="text-base font-semibold text-[#141414]">{title}</h3>
            {subtitle && <p className="text-xs text-[#6B6B6B] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#6B6B6B] hover:text-[#141414] rounded-md hover:bg-neutral-100 transition-colors cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5 flex-1">{children}</div>
      </div>
    </div>
  );
}
