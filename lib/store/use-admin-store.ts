"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  INITIAL_ADMIN_ORDERS,
  INITIAL_ADMIN_PRODUCTS,
  INITIAL_ADMIN_USERS,
  INITIAL_ADMINS,
  INITIAL_ROLES,
} from "@/lib/data/admin";
import type {
  AdminCustomer,
  AdminMember,
  AdminOrder,
  AdminOrderStatus,
  AdminProduct,
  AdminRole,
} from "@/lib/types/admin";

interface AdminStoreState {
  // Persisted domain state
  products: AdminProduct[];
  orders: AdminOrder[];
  users: AdminCustomer[];
  roles: AdminRole[];
  admins: AdminMember[];

  // Ephemeral UI state
  activeOrderId: string | null;
  activeUserId: string | null;
  toastMessage: string | null;

  // Product actions
  addProduct: (product: AdminProduct) => void;
  updateProduct: (product: AdminProduct) => void;
  toggleProductActive: (id: string) => void;

  // Order actions
  updateOrderStatus: (orderId: string, status: AdminOrderStatus) => void;
  updateOrderTracking: (orderId: string, trackingNumber: string) => void;

  // Customer actions
  updateUser: (user: AdminCustomer) => void;

  // Admin & Role actions
  addAdmin: (member: AdminMember) => void;
  createRole: (role: AdminRole) => void;
  updateRole: (role: AdminRole) => void;

  // Drawer actions
  openOrderDrawer: (orderId: string) => void;
  closeOrderDrawer: () => void;
  openUserDrawer: (userId: string) => void;
  closeUserDrawer: () => void;

  // Toast actions
  notify: (message: string) => void;
  clearToast: () => void;
}

let adminToastTimer: ReturnType<typeof setTimeout> | null = null;

export const useAdminStore = create<AdminStoreState>()(
  persist(
    (set, get) => ({
      products: INITIAL_ADMIN_PRODUCTS,
      orders: INITIAL_ADMIN_ORDERS,
      users: INITIAL_ADMIN_USERS,
      roles: INITIAL_ROLES,
      admins: INITIAL_ADMINS,

      activeOrderId: null,
      activeUserId: null,
      toastMessage: null,

      addProduct: (product) => {
        set((state) => ({ products: [product, ...state.products] }));
        get().notify(`Added "${product.name}" to catalog`);
      },

      updateProduct: (product) => {
        set((state) => ({
          products: state.products.map((p) => (p.id === product.id ? product : p)),
        }));
        get().notify(`Saved stock updates for ${product.name}`);
      },

      toggleProductActive: (id) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, isActive: !p.isActive } : p
          ),
        }));
        get().notify("Product visibility updated");
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, status } : order
          ),
        }));
        get().notify(`Order #${orderId} updated to ${status}`);
      },

      updateOrderTracking: (orderId, trackingNumber) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, trackingNumber } : order
          ),
        }));
        get().notify(`Tracking number saved for #${orderId}`);
      },

      updateUser: (updatedUser) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === updatedUser.id ? updatedUser : user
          ),
        }));
        get().notify(`Updated details for ${updatedUser.name}`);
      },

      addAdmin: (member) => {
        set((state) => ({ admins: [member, ...state.admins] }));
        get().notify(`Added admin ${member.name}`);
      },

      createRole: (role) => {
        set((state) => ({ roles: [...state.roles, role] }));
        get().notify(`Created new role "${role.name}"`);
      },

      updateRole: (role) => {
        set((state) => ({
          roles: state.roles.map((existing) =>
            existing.id === role.id ? role : existing
          ),
        }));
        get().notify(`Updated role "${role.name}"`);
      },

      openOrderDrawer: (orderId) => set({ activeOrderId: orderId }),
      closeOrderDrawer: () => set({ activeOrderId: null }),
      openUserDrawer: (userId) => set({ activeUserId: userId }),
      closeUserDrawer: () => set({ activeUserId: null }),

      notify: (message) => {
        if (adminToastTimer) {
          clearTimeout(adminToastTimer);
        }
        set({ toastMessage: message });
        adminToastTimer = setTimeout(() => {
          set({ toastMessage: null });
          adminToastTimer = null;
        }, 2800);
      },

      clearToast: () => {
        if (adminToastTimer) {
          clearTimeout(adminToastTimer);
          adminToastTimer = null;
        }
        set({ toastMessage: null });
      },
    }),
    {
      name: "atelier-noir-admin-v1",
      skipHydration: true,
      partialize: (state) => ({
        products: state.products,
        orders: state.orders,
        users: state.users,
        roles: state.roles,
        admins: state.admins,
      }),
    }
  )
);
