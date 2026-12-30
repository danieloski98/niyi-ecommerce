import type { OrderStatus } from "@/lib/types/commerce";

const STATUS_STYLES: Record<OrderStatus, string> = {
  Delivered: "bg-[#EFF4F1] text-[#2F4F3E] border-[#D3E0D8]",
  Processing: "bg-[#F7EFEA] text-[#8C4A32] border-[#E7D4C9]",
  Shipped: "bg-[#F3F2EE] text-[#4B4740] border-[#DFDCD5]",
};

export function StatusPill({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-[11px] font-medium tracking-wider uppercase border rounded-[2px] ${
        STATUS_STYLES[status] ?? STATUS_STYLES.Processing
      }`}
    >
      {status}
    </span>
  );
}
