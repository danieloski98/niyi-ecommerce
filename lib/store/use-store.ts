"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PROMO_CODES } from "@/lib/constants/store";
import {
  INITIAL_ADDRESSES,
  INITIAL_CART_ITEMS,
  INITIAL_ORDERS,
  INITIAL_USER_PROFILE,
} from "@/lib/data/fixtures";
import type {
  Address,
  AddressInput,
  CartItem,
  Order,
  Product,
  ProductSize,
  UserProfile,
} from "@/lib/types/commerce";
import { calculateCartTotals, formatOrderDate } from "@/lib/utils/format";

interface StoreState {
  // Persisted domain state
  cart: CartItem[];
  appliedPromoCode: string | null;
  isLoggedIn: boolean;
  userProfile: UserProfile;
  addresses: Address[];
  selectedAddressId: string;
  orders: Order[];
  latestOrderId: string;

  // Ephemeral UI state (not persisted)
  toastMessage: string | null;
  addressModalOpen: boolean;
  editingAddress: Address | null;

  // Cart actions
  addToCart: (product: Product, color: string, size: ProductSize, qty?: number) => void;
  updateCartQty: (key: string, delta: number) => void;
  removeCartItem: (key: string) => void;
  applyPromoCode: (rawCode: string) => boolean;
  removePromoCode: () => void;

  // Auth & profile actions
  signIn: (email?: string) => void;
  signOut: () => void;
  updateUserProfile: (profile: UserProfile) => void;

  // Address actions
  selectAddress: (id: string) => void;
  openCreateAddressModal: () => void;
  openEditAddressModal: (address: Address) => void;
  closeAddressModal: () => void;
  saveAddress: (data: AddressInput) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  // Checkout / Order actions
  placeOrder: () => Order | null;

  // Toast actions
  showToast: (message: string) => void;
  clearToast: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: INITIAL_CART_ITEMS,
      appliedPromoCode: null,
      isLoggedIn: true,
      userProfile: INITIAL_USER_PROFILE,
      addresses: INITIAL_ADDRESSES,
      selectedAddressId: INITIAL_ADDRESSES[0]?.id ?? "",
      orders: INITIAL_ORDERS,
      latestOrderId: INITIAL_ORDERS[0]?.id ?? "",

      toastMessage: null,
      addressModalOpen: false,
      editingAddress: null,

      addToCart: (product, color, size, qty = 1) => {
        const key = `${product.id}-${color}-${size}`;
        set((state) => {
          const existing = state.cart.find((item) => item.key === key);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.key === key ? { ...item, qty: item.qty + qty } : item
              ),
            };
          }
          return {
            cart: [
              ...state.cart,
              {
                key,
                productId: product.id,
                productSlug: product.slug,
                name: product.name,
                color,
                size,
                price: product.price,
                qty,
                image: product.images[0],
              },
            ],
          };
        });
        get().showToast(`Added ${product.name} (${color} / ${size}) to bag`);
      },

      updateCartQty: (key, delta) => {
        set((state) => ({
          cart: state.cart
            .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
            .filter((item) => item.qty > 0),
        }));
      },

      removeCartItem: (key) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.key !== key),
        }));
      },

      applyPromoCode: (rawCode) => {
        const normalized = rawCode.trim().toUpperCase();
        if (PROMO_CODES[normalized]) {
          set({ appliedPromoCode: normalized });
          get().showToast(`Promo code ${normalized} applied (10% off)`);
          return true;
        }
        get().showToast("Try code ATELIER10 for 10% off");
        return false;
      },

      removePromoCode: () => {
        set({ appliedPromoCode: null });
      },

      signIn: (email) => {
        set((state) => ({
          isLoggedIn: true,
          userProfile: email ? { ...state.userProfile, email } : state.userProfile,
        }));
        get().showToast("Welcome back to Atelier Noir");
      },

      signOut: () => {
        set({ isLoggedIn: false });
        get().showToast("Signed out");
      },

      updateUserProfile: (profile) => {
        set({ userProfile: profile });
        get().showToast("Account details saved");
      },

      selectAddress: (id) => {
        set({ selectedAddressId: id });
      },

      openCreateAddressModal: () => {
        set({ editingAddress: null, addressModalOpen: true });
      },

      openEditAddressModal: (address) => {
        set({ editingAddress: address, addressModalOpen: true });
      },

      closeAddressModal: () => {
        set({ addressModalOpen: false, editingAddress: null });
      },

      saveAddress: (data) => {
        const { editingAddress } = get();
        if (editingAddress) {
          set((state) => ({
            addresses: state.addresses.map((addr) => {
              if (addr.id === editingAddress.id) {
                return { ...data, id: addr.id };
              }
              return data.isDefault ? { ...addr, isDefault: false } : addr;
            }),
            selectedAddressId: editingAddress.id,
          }));
          get().showToast("Address updated");
        } else {
          const newId = `addr-${Date.now()}`;
          set((state) => {
            const existing = data.isDefault
              ? state.addresses.map((addr) => ({ ...addr, isDefault: false }))
              : state.addresses;
            return {
              addresses: [{ ...data, id: newId }, ...existing],
              selectedAddressId: newId,
            };
          });
          get().showToast("New address added");
        }
      },

      deleteAddress: (id) => {
        set((state) => {
          const remaining = state.addresses.filter((addr) => addr.id !== id);
          const nextSelected =
            state.selectedAddressId === id
              ? remaining[0]?.id ?? ""
              : state.selectedAddressId;
          return {
            addresses: remaining,
            selectedAddressId: nextSelected,
          };
        });
        get().showToast("Address removed");
      },

      setDefaultAddress: (id) => {
        set((state) => ({
          addresses: state.addresses.map((addr) => ({
            ...addr,
            isDefault: addr.id === id,
          })),
          selectedAddressId: id,
        }));
        get().showToast("Default address updated");
      },

      placeOrder: () => {
        const { cart, addresses, selectedAddressId, appliedPromoCode } = get();
        if (cart.length === 0) return null;

        const addr =
          addresses.find((item) => item.id === selectedAddressId) ?? addresses[0];
        if (!addr) {
          get().showToast("Please select or add a shipping address");
          return null;
        }

        const totals = calculateCartTotals(cart, appliedPromoCode);
        const randomSuffix = Math.floor(4800 + Math.random() * 199);

        const newOrder: Order = {
          id: `ORD-2026-${randomSuffix}`,
          date: formatOrderDate(),
          status: "Processing",
          total: totals.total,
          subtotal: totals.subtotal,
          shipping: totals.shippingFee,
          tax: totals.tax,
          discount: totals.discount,
          addressSnapshot: {
            fullName: addr.fullName,
            street: `${addr.street}${addr.apt ? `, ${addr.apt}` : ""}`,
            cityState: `${addr.city}${addr.state ? `, ${addr.state}` : ""} ${addr.postalCode || ""}`.trim(),
            country: addr.country,
            phone: addr.phone,
          },
          items: cart.map((item) => ({
            name: item.name,
            color: item.color,
            size: item.size,
            price: item.price,
            qty: item.qty,
            image: item.image,
          })),
        };

        set((state) => ({
          orders: [newOrder, ...state.orders],
          latestOrderId: newOrder.id,
          cart: [],
          appliedPromoCode: null,
        }));

        return newOrder;
      },

      showToast: (message) => {
        if (toastTimer) {
          clearTimeout(toastTimer);
        }
        set({ toastMessage: message });
        toastTimer = setTimeout(() => {
          set({ toastMessage: null });
          toastTimer = null;
        }, 2800);
      },

      clearToast: () => {
        if (toastTimer) {
          clearTimeout(toastTimer);
          toastTimer = null;
        }
        set({ toastMessage: null });
      },
    }),
    {
      name: "atelier-noir-store-v1",
      skipHydration: true,
      partialize: (state) => ({
        cart: state.cart,
        appliedPromoCode: state.appliedPromoCode,
        isLoggedIn: state.isLoggedIn,
        userProfile: state.userProfile,
        addresses: state.addresses,
        selectedAddressId: state.selectedAddressId,
        orders: state.orders,
        latestOrderId: state.latestOrderId,
      }),
    }
  )
);
