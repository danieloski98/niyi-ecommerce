import type {
  AdminCustomer,
  AdminMember,
  AdminOrder,
  AdminOrderStatus,
  AdminProduct,
  AdminRole,
  MonthlySalesPoint,
  PermissionModule,
  StockState,
  TimelineStep,
} from "@/lib/types/admin";

export const PERMISSION_MODULES: PermissionModule[] = [
  { module: "Overview", actions: ["View"] },
  { module: "Products", actions: ["View", "Create", "Edit", "Delete"] },
  { module: "Orders", actions: ["View", "Update Status", "Edit Tracking"] },
  { module: "Users", actions: ["View", "Edit"] },
  { module: "Admins & Roles", actions: ["View", "Create", "Edit", "Delete"] },
  { module: "Settings", actions: ["Update Password"] },
];

export const ALL_PERMISSIONS: string[] = PERMISSION_MODULES.flatMap((group) =>
  group.actions.map((action) => `${group.module}: ${action}`)
);

export const INITIAL_ROLES: AdminRole[] = [
  {
    id: "role-super",
    name: "Super Admin",
    description:
      "Full unrestricted access across catalog, orders, customers, and team governance.",
    permissions: ALL_PERMISSIONS,
    isSystem: true,
  },
  {
    id: "role-manager",
    name: "Store Manager",
    description:
      "Manages inventory, pricing, customer orders, and client support details.",
    permissions: [
      "Overview: View",
      "Products: View",
      "Products: Create",
      "Products: Edit",
      "Orders: View",
      "Orders: Update Status",
      "Orders: Edit Tracking",
      "Users: View",
      "Users: Edit",
      "Settings: Update Password",
    ],
    isSystem: false,
  },
  {
    id: "role-clerk",
    name: "Fulfillment Clerk",
    description:
      "Handles order packaging, dispatch status updates, and tracking numbers.",
    permissions: [
      "Overview: View",
      "Products: View",
      "Orders: View",
      "Orders: Update Status",
      "Orders: Edit Tracking",
      "Settings: Update Password",
    ],
    isSystem: false,
  },
];

export const INITIAL_ADMINS: AdminMember[] = [
  {
    id: "adm-1",
    name: "Daniel Ibinabo",
    email: "daniel@ateliernoir.com",
    roleId: "role-super",
    status: "Active",
    lastActive: "Just now",
  },
  {
    id: "adm-2",
    name: "Ngozi Eze",
    email: "ngozi@ateliernoir.com",
    roleId: "role-manager",
    status: "Active",
    lastActive: "18 mins ago",
  },
  {
    id: "adm-3",
    name: "Tunde Bakare",
    email: "tunde@ateliernoir.com",
    roleId: "role-clerk",
    status: "Active",
    lastActive: "2 hours ago",
  },
  {
    id: "adm-4",
    name: "Amaka Nwosu",
    email: "amaka@ateliernoir.com",
    roleId: "role-clerk",
    status: "Inactive",
    lastActive: "Dec 12, 2026",
  },
];

export const INITIAL_ADMIN_PRODUCTS: AdminProduct[] = [
  {
    id: "prod-1",
    name: "Tailored Wool Overcoat",
    category: "Outerwear",
    basePrice: 380,
    isActive: true,
    swatch: "#1A1A1A",
    variants: [
      { id: "v1", sku: "OW-BLK-S", color: "Obsidian", size: "S", stock: 8 },
      { id: "v2", sku: "OW-BLK-M", color: "Obsidian", size: "M", stock: 12 },
      { id: "v3", sku: "OW-BLK-L", color: "Obsidian", size: "L", stock: 4 },
      { id: "v4", sku: "OW-CML-M", color: "Camel", size: "M", stock: 2 },
    ],
  },
  {
    id: "prod-2",
    name: "Merino Wool Turtleneck",
    category: "Knitwear",
    basePrice: 165,
    isActive: true,
    swatch: "#DFD7C8",
    variants: [
      { id: "v5", sku: "KN-OAT-S", color: "Oat", size: "S", stock: 11 },
      { id: "v6", sku: "KN-OAT-M", color: "Oat", size: "M", stock: 15 },
      { id: "v7", sku: "KN-BLK-M", color: "Obsidian", size: "M", stock: 6 },
      { id: "v8", sku: "KN-SLT-L", color: "Slate", size: "L", stock: 3 },
    ],
  },
  {
    id: "prod-3",
    name: "Relaxed Pleated Trousers",
    category: "Trousers",
    basePrice: 195,
    isActive: true,
    swatch: "#363636",
    variants: [
      { id: "v9", sku: "TR-CHR-S", color: "Charcoal", size: "S", stock: 2 },
      { id: "v10", sku: "TR-CHR-M", color: "Charcoal", size: "M", stock: 3 },
      { id: "v11", sku: "TR-OLV-L", color: "Olive", size: "L", stock: 1 },
    ],
  },
  {
    id: "prod-4",
    name: "Cashmere Blend Cardigan",
    category: "Knitwear",
    basePrice: 245,
    isActive: true,
    swatch: "#4A3728",
    variants: [
      { id: "v12", sku: "KN-ESP-S", color: "Espresso", size: "S", stock: 0 },
      { id: "v13", sku: "KN-ESP-M", color: "Espresso", size: "M", stock: 0 },
      { id: "v14", sku: "KN-OAT-L", color: "Oat", size: "L", stock: 0 },
    ],
  },
  {
    id: "prod-5",
    name: "Heavyweight Cotton Tee",
    category: "Essentials",
    basePrice: 58,
    isActive: true,
    swatch: "#F0EDE6",
    variants: [
      { id: "v15", sku: "ES-CHK-S", color: "Chalk", size: "S", stock: 18 },
      { id: "v16", sku: "ES-CHK-M", color: "Chalk", size: "M", stock: 24 },
      { id: "v17", sku: "ES-BLK-L", color: "Obsidian", size: "L", stock: 16 },
    ],
  },
  {
    id: "prod-6",
    name: "Structured Linen Blazer",
    category: "Outerwear",
    basePrice: 290,
    isActive: false,
    swatch: "#4E5745",
    variants: [
      { id: "v18", sku: "OW-OLV-M", color: "Olive", size: "M", stock: 5 },
      { id: "v19", sku: "OW-OLV-L", color: "Olive", size: "L", stock: 2 },
    ],
  },
];

export const INITIAL_ADMIN_USERS: AdminCustomer[] = [
  {
    id: "usr-1",
    name: "Adaeze Okafor",
    email: "adaeze.okafor@example.com",
    phone: "+234 809 412 8830",
    address: "14 Admiralty Way, Lekki Phase 1, Lagos",
    joinedDate: "Mar 12, 2026",
    status: "Active",
  },
  {
    id: "usr-2",
    name: "Chinedu Balogun",
    email: "chinedu.b@example.com",
    phone: "+234 803 551 2094",
    address: "28 Tombia Street, GRA Phase 2, Port Harcourt",
    joinedDate: "May 04, 2026",
    status: "Active",
  },
  {
    id: "usr-3",
    name: "Zainab Bello",
    email: "zainab.bello@example.com",
    phone: "+234 812 778 4412",
    address: "7 Aminu Kano Crescent, Wuse II, Abuja",
    joinedDate: "Jul 19, 2026",
    status: "Active",
  },
  {
    id: "usr-4",
    name: "Kemi Adeyemi",
    email: "kemi.adeyemi@example.com",
    phone: "+234 805 901 3340",
    address: "42 Allen Avenue, Ikeja, Lagos",
    joinedDate: "Sep 28, 2026",
    status: "Suspended",
  },
];

export const INITIAL_ADMIN_ORDERS: AdminOrder[] = [
  {
    id: "ORD-4821",
    userId: "usr-1",
    customerName: "Adaeze Okafor",
    customerEmail: "adaeze.okafor@example.com",
    customerPhone: "+234 809 412 8830",
    shippingAddress: "14 Admiralty Way, Lekki Phase 1, Lagos",
    date: "Dec 29, 2026",
    status: "Processing",
    trackingNumber: "AN-DHL-883402",
    subtotal: 545,
    shipping: 0,
    total: 545,
    items: [
      { name: "Tailored Wool Overcoat", variant: "Obsidian / M", qty: 1, price: 380 },
      { name: "Merino Wool Turtleneck", variant: "Oat / M", qty: 1, price: 165 },
    ],
  },
  {
    id: "ORD-4820",
    userId: "usr-2",
    customerName: "Chinedu Balogun",
    customerEmail: "chinedu.b@example.com",
    customerPhone: "+234 803 551 2094",
    shippingAddress: "28 Tombia Street, GRA Phase 2, Port Harcourt",
    date: "Dec 28, 2026",
    status: "Shipped",
    trackingNumber: "AN-DHL-883219",
    subtotal: 390,
    shipping: 0,
    total: 390,
    items: [
      { name: "Relaxed Pleated Trousers", variant: "Charcoal / M", qty: 2, price: 195 },
    ],
  },
  {
    id: "ORD-4819",
    userId: "usr-3",
    customerName: "Zainab Bello",
    customerEmail: "zainab.bello@example.com",
    customerPhone: "+234 812 778 4412",
    shippingAddress: "7 Aminu Kano Crescent, Wuse II, Abuja",
    date: "Dec 27, 2026",
    status: "Pending",
    trackingNumber: "",
    subtotal: 165,
    shipping: 18,
    total: 183,
    items: [
      { name: "Merino Wool Turtleneck", variant: "Slate / L", qty: 1, price: 165 },
    ],
  },
  {
    id: "ORD-4818",
    userId: "usr-1",
    customerName: "Adaeze Okafor",
    customerEmail: "adaeze.okafor@example.com",
    customerPhone: "+234 809 412 8830",
    shippingAddress: "14 Admiralty Way, Lekki Phase 1, Lagos",
    date: "Dec 18, 2026",
    status: "Delivered",
    trackingNumber: "AN-DHL-881094",
    subtotal: 174,
    shipping: 18,
    total: 192,
    items: [
      { name: "Heavyweight Cotton Tee", variant: "Chalk / M", qty: 3, price: 58 },
    ],
  },
  {
    id: "ORD-4817",
    userId: "usr-4",
    customerName: "Kemi Adeyemi",
    customerEmail: "kemi.adeyemi@example.com",
    customerPhone: "+234 805 901 3340",
    shippingAddress: "42 Allen Avenue, Ikeja, Lagos",
    date: "Dec 14, 2026",
    status: "Cancelled",
    trackingNumber: "",
    subtotal: 245,
    shipping: 0,
    total: 245,
    items: [
      { name: "Cashmere Blend Cardigan", variant: "Espresso / M", qty: 1, price: 245 },
    ],
  },
  {
    id: "ORD-4816",
    userId: "usr-2",
    customerName: "Chinedu Balogun",
    customerEmail: "chinedu.b@example.com",
    customerPhone: "+234 803 551 2094",
    shippingAddress: "28 Tombia Street, GRA Phase 2, Port Harcourt",
    date: "Dec 09, 2026",
    status: "Paid",
    trackingNumber: "",
    subtotal: 380,
    shipping: 0,
    total: 380,
    items: [
      { name: "Tailored Wool Overcoat", variant: "Camel / M", qty: 1, price: 380 },
    ],
  },
];

export const SALES_DATA_BY_YEAR: Record<"2026" | "2025", MonthlySalesPoint[]> = {
  "2026": [
    { month: "Jan", sales: 14200, orders: 62 },
    { month: "Feb", sales: 16800, orders: 71 },
    { month: "Mar", sales: 19500, orders: 84 },
    { month: "Apr", sales: 17900, orders: 76 },
    { month: "May", sales: 22400, orders: 95 },
    { month: "Jun", sales: 24800, orders: 108 },
    { month: "Jul", sales: 21300, orders: 89 },
    { month: "Aug", sales: 25600, orders: 112 },
    { month: "Sep", sales: 28900, orders: 124 },
    { month: "Oct", sales: 31200, orders: 138 },
    { month: "Nov", sales: 39400, orders: 174 },
    { month: "Dec", sales: 44800, orders: 196 },
  ],
  "2025": [
    { month: "Jan", sales: 9800, orders: 44 },
    { month: "Feb", sales: 11200, orders: 50 },
    { month: "Mar", sales: 13400, orders: 58 },
    { month: "Apr", sales: 12800, orders: 54 },
    { month: "May", sales: 15900, orders: 67 },
    { month: "Jun", sales: 17200, orders: 72 },
    { month: "Jul", sales: 16100, orders: 69 },
    { month: "Aug", sales: 18500, orders: 78 },
    { month: "Sep", sales: 20400, orders: 88 },
    { month: "Oct", sales: 22100, orders: 94 },
    { month: "Nov", sales: 29800, orders: 128 },
    { month: "Dec", sales: 33600, orders: 145 },
  ],
};

export const ORDER_STATUSES: readonly AdminOrderStatus[] = [
  "Pending",
  "Paid",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
] as const;

export const TIMELINE_STEPS: readonly TimelineStep[] = [
  "Pending",
  "Paid",
  "Processing",
  "Shipped",
  "Delivered",
] as const;

export const TIMELINE_LABELS: Record<TimelineStep, string> = {
  Pending: "Order Placed",
  Paid: "Payment Verified",
  Processing: "Processing",
  Shipped: "Shipped",
  Delivered: "Delivered",
};

export function formatAdminCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProductTotalStock(product: AdminProduct): number {
  return product.variants.reduce((sum, variant) => sum + Number(variant.stock || 0), 0);
}

export function getStockState(totalStock: number): StockState {
  if (totalStock === 0) return "Out of Stock";
  if (totalStock <= 8) return "Low Stock";
  return "In Stock";
}
