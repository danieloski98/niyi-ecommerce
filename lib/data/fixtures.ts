import type { Address, CartItem, Order, UserProfile } from "@/lib/types/commerce";
import { CATALOG_PRODUCTS } from "@/lib/data/products";

export const INITIAL_USER_PROFILE: UserProfile = {
  firstName: "Adaeze",
  lastName: "Okafor",
  email: "adaeze.okafor@atelier.example",
  phone: "+234 809 412 8830",
};

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    key: "p2-Oat-M",
    productId: "p2",
    productSlug: CATALOG_PRODUCTS[1].slug,
    name: CATALOG_PRODUCTS[1].name,
    color: "Oat",
    size: "M",
    price: CATALOG_PRODUCTS[1].price,
    qty: 1,
    image: CATALOG_PRODUCTS[1].images[0],
  },
  {
    key: "p3-Charcoal-L",
    productId: "p3",
    productSlug: CATALOG_PRODUCTS[2].slug,
    name: CATALOG_PRODUCTS[2].name,
    color: "Charcoal",
    size: "L",
    price: CATALOG_PRODUCTS[2].price,
    qty: 1,
    image: CATALOG_PRODUCTS[2].images[0],
  },
];

export const INITIAL_ADDRESSES: Address[] = [
  {
    id: "addr-1",
    fullName: "Adaeze Okafor",
    phone: "+234 809 412 8830",
    street: "14 Admiralty Way, Lekki Phase 1",
    apt: "Suite 4B",
    city: "Lagos",
    state: "Lagos State",
    postalCode: "105102",
    country: "Nigeria",
    isDefault: true,
  },
  {
    id: "addr-2",
    fullName: "Adaeze Okafor",
    phone: "+234 809 412 8830",
    street: "28 Tombia Street, GRA Phase 2",
    apt: "",
    city: "Port Harcourt",
    state: "Rivers State",
    postalCode: "500272",
    country: "Nigeria",
    isDefault: false,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ORD-2026-4709",
    date: "Dec 18, 2026",
    status: "Delivered",
    total: 360,
    subtotal: 340,
    shipping: 0,
    tax: 20,
    addressSnapshot: {
      fullName: "Adaeze Okafor",
      street: "14 Admiralty Way, Lekki Phase 1, Suite 4B",
      cityState: "Lagos, Lagos State 105102",
      country: "Nigeria",
      phone: "+234 809 412 8830",
    },
    items: [
      {
        name: "Merino Wool Turtleneck",
        color: "Oat",
        size: "M",
        price: 165,
        qty: 1,
        image:
          "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Heavyweight Cotton Tee",
        color: "Obsidian",
        size: "M",
        price: 58,
        qty: 3,
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
      },
    ],
  },
  {
    id: "ORD-2026-4621",
    date: "Nov 29, 2026",
    status: "Shipped",
    total: 405,
    subtotal: 380,
    shipping: 0,
    tax: 25,
    addressSnapshot: {
      fullName: "Adaeze Okafor",
      street: "28 Tombia Street, GRA Phase 2",
      cityState: "Port Harcourt, Rivers State 500272",
      country: "Nigeria",
      phone: "+234 809 412 8830",
    },
    items: [
      {
        name: "Tailored Wool Overcoat",
        color: "Obsidian",
        size: "M",
        price: 380,
        qty: 1,
        image:
          "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=400&q=80",
      },
    ],
  },
];
