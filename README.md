# Atelier Noir — Minimalist E-Commerce Storefront

Production-ready Next.js 16 (App Router) e-commerce storefront for **Atelier Noir**, built with React 19, TypeScript, Tailwind CSS v4, Zustand, and `lucide-react`.

## Storefront Routes

| Route | View | Description |
| --- | --- | --- |
| `/` | Shop / Home | Editorial hero, curated Top Products, and full catalog with search, category tabs, size chips, and price sorting |
| `/products/[slug]` | Single Product View | Image gallery, color & size matrix, dynamic SKU & stock indicator, quantity selector, care/shipping accordions, and related items |
| `/login` | Sign In | Split editorial client access screen with password toggle and guest checkout path |
| `/cart` | Shopping Bag | Line-item quantity controls, promo code support (`ATELIER10` for 10% off), and sticky order summary |
| `/checkout/address` | Shipping Address | Multi-step checkout indicator, selectable saved address cards, add/edit/delete modal, compact summary, and order placement |
| `/checkout/confirmation` | Order Complete | Confirmation receipt with order number, shipping snapshot, estimated delivery, and itemized breakdown |
| `/profile` | Client Profile | Sidebar tabs for Order History (expandable), Account Details, and Saved Addresses (`?tab=orders\|details\|addresses`) |

## Admin Console Routes

| Route | View | Description |
| --- | --- | --- |
| `/admin` | Overview | KPI cards, interactive monthly Sales/Orders bar chart (2026/2025), and Recent Orders table |
| `/admin/products` | Products | Catalog inventory table with search, category/stock filters, visibility toggle, Manage Stock modal, and Add Product modal |
| `/admin/orders` | Orders | Status filter tabs, search, inline status updates, and Order Tracking slide-over drawer |
| `/admin/users` | Users | Customer directory with order counts, total spend, and User Detail slide-over drawer with inline edit & order history |
| `/admin/admins` | Admins & Roles | Admin team roster + invite modal, and Roles & Permissions cards + custom role permission matrix modal |
| `/admin/settings` | Settings | Admin password update form with live strength meter and requirement checklist |

## Project Architecture

```
app/                    # Next.js App Router pages, layout, global styles
components/
  ├── auth/             # Login & account access views
  ├── cart/             # Shopping bag views
  ├── catalog/          # Home catalog, product cards, product detail view
  ├── checkout/         # Address selection & order confirmation views
  ├── layout/           # Header, footer, toast, storefront shell
  ├── profile/          # Profile tabs (orders, details, addresses)
  └── ui/               # Shared UI primitives (SafeImage, StatusPill, AddressModal)
lib/
  ├── constants/        # Store configuration, categories, sizes, swatches, promo codes
  ├── data/             # Catalog products, selectors, and starter fixtures
  ├── store/            # Persisted Zustand store (cart, auth, addresses, orders, UI)
  ├── types/            # Domain TypeScript interfaces
  └── utils/            # Currency formatting, SKU builder, stock & cart total calculators
```

## Development

```bash
bun install
bun run dev
```

## Database (Prisma 8 + PostgreSQL)

This project uses **Prisma 8** (`@prisma/orm-postgres`) with a PostgreSQL data contract at `prisma/contract.prisma` and runtime entry point at `prisma/db.ts`.

1. Copy `.env.example` to `.env` and set `DATABASE_URL` to your PostgreSQL instance.
2. Emit contract artifacts (`prisma/contract.json` & `prisma/contract.d.ts`):
   ```bash
   bun run db:emit
   ```
3. Initialize your database schema and contract signature:
   ```bash
   bun run db:init
   ```
4. Seed initial roles, admins, products, variants, promo code (`ATELIER10`), and sample customer/order:
   ```bash
   bun run db:seed
   ```
5. Plan and apply migrations as you evolve `prisma/contract.prisma`:
   ```bash
   bun run db:emit
   bun run db:plan -- --name <migration-slug>
   bun run db:migrate
   ```
6. Inspect data visually with Prisma Studio:
   ```bash
   bun run db:studio
   ```

## Verification Scripts

```bash
bun run db:emit
bun run typecheck
bun run lint
bun run build
```
