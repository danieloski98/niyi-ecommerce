const BADGE_STYLES: Record<string, string> = {
  Delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "In Stock": "bg-emerald-50 text-emerald-700 border-emerald-200",
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Processing: "bg-amber-50 text-amber-700 border-amber-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  "Low Stock": "bg-amber-50 text-amber-700 border-amber-200",
  Shipped: "bg-slate-100 text-slate-700 border-slate-200",
  Paid: "bg-blue-50 text-blue-700 border-blue-200",
  Cancelled: "bg-red-50 text-red-700 border-red-200",
  "Out of Stock": "bg-red-50 text-red-700 border-red-200",
  Suspended: "bg-red-50 text-red-700 border-red-200",
  Inactive: "bg-neutral-100 text-neutral-600 border-neutral-200",
  Hidden: "bg-neutral-100 text-neutral-600 border-neutral-200",
};

export function AdminStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-full border whitespace-nowrap ${
        BADGE_STYLES[status] ?? "bg-neutral-100 text-neutral-700 border-neutral-200"
      }`}
    >
      {status}
    </span>
  );
}
