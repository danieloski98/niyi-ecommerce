"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  LayoutDashboard,
  Menu,
  Package,
  Settings,
  Shield,
  ShoppingBag,
  Users,
  X,
} from "lucide-react";
import { useAdminStore } from "@/lib/store/use-admin-store";
import { OrderTrackingDrawer } from "@/components/admin/drawers/order-tracking-drawer";
import { UserDetailDrawer } from "@/components/admin/drawers/user-detail-drawer";

const ADMIN_NAV_ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package, exact: false },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag, exact: false },
  { href: "/admin/users", label: "Users", icon: Users, exact: false },
  { href: "/admin/admins", label: "Admins & Roles", icon: Shield, exact: false },
  { href: "/admin/settings", label: "Settings", icon: Settings, exact: false },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const orders = useAdminStore((state) => state.orders);
  const users = useAdminStore((state) => state.users);
  const activeOrderId = useAdminStore((state) => state.activeOrderId);
  const activeUserId = useAdminStore((state) => state.activeUserId);
  const toastMessage = useAdminStore((state) => state.toastMessage);
  const closeOrderDrawer = useAdminStore((state) => state.closeOrderDrawer);
  const openOrderDrawer = useAdminStore((state) => state.openOrderDrawer);
  const closeUserDrawer = useAdminStore((state) => state.closeUserDrawer);
  const updateOrderStatus = useAdminStore((state) => state.updateOrderStatus);
  const updateOrderTracking = useAdminStore((state) => state.updateOrderTracking);
  const updateUser = useAdminStore((state) => state.updateUser);

  useEffect(() => {
    void useAdminStore.persist.rehydrate();
  }, []);

  const isNavActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const currentNavItem =
    ADMIN_NAV_ITEMS.find((item) => isNavActive(item.href, item.exact)) ??
    ADMIN_NAV_ITEMS[0];

  const pendingOrdersCount = orders.filter(
    (order) => order.status === "Pending" || order.status === "Processing"
  ).length;

  const activeOrder = orders.find((order) => order.id === activeOrderId) ?? null;
  const activeUser = users.find((user) => user.id === activeUserId) ?? null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#141414] flex font-sans">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Fixed Left Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-white border-r border-[#EAEAEA] flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Wordmark */}
          <div className="h-16 px-6 flex items-center justify-between border-b border-[#EAEAEA]">
            <Link href="/admin" onClick={() => setMobileMenuOpen(false)}>
              <p className="font-serif text-xl tracking-[0.14em] uppercase text-[#141414] leading-none">
                Atelier Noir
              </p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B6B6B] mt-1">
                Admin Console
              </p>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1 text-[#6B6B6B] hover:text-[#141414] cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav aria-label="Admin Navigation" className="p-3 space-y-1">
            {ADMIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = isNavActive(item.href, item.exact);
              const badgeCount =
                item.href === "/admin/orders" ? pendingOrdersCount : 0;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-md text-sm transition-colors ${
                    isActive
                      ? "bg-[#141414] text-white font-medium"
                      : "text-[#6B6B6B] hover:bg-neutral-100 hover:text-[#141414]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4 stroke-[1.7]" />
                    <span>{item.label}</span>
                  </span>
                  {badgeCount > 0 && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {badgeCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logged-in Admin Footer */}
        <div className="p-4 border-t border-[#EAEAEA] space-y-2">
          <Link
            href="/admin/settings"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center gap-3 p-2 rounded-md hover:bg-neutral-50 transition-colors text-left"
          >
            <div className="w-9 h-9 rounded-full bg-[#141414] text-white flex items-center justify-center text-xs font-medium shrink-0">
              DI
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[#141414] truncate">
                Daniel Ibinabo
              </p>
              <p className="text-[11px] text-[#6B6B6B] truncate">Super Admin</p>
            </div>
            <Settings className="w-3.5 h-3.5 text-[#6B6B6B] shrink-0" />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-sm border-b border-[#EAEAEA] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-[#141414] hover:bg-neutral-100 rounded-md cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-semibold text-[#141414]">
              {currentNavItem.label}
            </h1>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#6B6B6B]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#6B6B6B] hover:text-[#141414] transition-colors"
            >
              <span className="hidden sm:inline">View Storefront</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <span className="hidden sm:inline text-[#EAEAEA]">|</span>
            <span className="hidden sm:inline">Dec 30, 2026</span>
          </div>
        </header>

        {/* Active Section */}
        <main className="p-4 sm:p-8 max-w-[1400px] w-full mx-auto flex-1">
          {children}
        </main>
      </div>

      {/* Cross-Section Order Detail & Tracking Drawer */}
      <OrderTrackingDrawer
        order={activeOrder}
        onClose={closeOrderDrawer}
        onUpdateStatus={updateOrderStatus}
        onUpdateTracking={updateOrderTracking}
      />

      {/* Cross-Section User Detail Slide-over Drawer */}
      <UserDetailDrawer
        user={activeUser}
        orders={orders}
        onClose={closeUserDrawer}
        onSaveUser={updateUser}
        onOpenOrder={(orderId) => {
          closeUserDrawer();
          openOrderDrawer(orderId);
        }}
      />

      {/* Admin Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-[60] bg-[#141414] text-white text-xs px-4 py-3 rounded-md shadow-lg flex items-center gap-2 border border-white/10"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
