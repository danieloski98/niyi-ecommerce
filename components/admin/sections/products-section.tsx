"use client";

import { useState } from "react";
import { Plus, Search } from "lucide-react";
import {
  formatAdminCurrency,
  getProductTotalStock,
  getStockState,
} from "@/lib/data/admin";
import { useAdminStore } from "@/lib/store/use-admin-store";
import type { AdminProduct, StockState } from "@/lib/types/admin";
import type { CategoryFilter, ProductCategory } from "@/lib/types/commerce";
import { ModalShell } from "@/components/admin/ui/modal-shell";
import { AdminStatusBadge } from "@/components/admin/ui/status-badge";

const INITIAL_NEW_PRODUCT = {
  name: "",
  category: "Outerwear" as ProductCategory,
  basePrice: "",
  swatch: "#141414",
  color: "Obsidian",
  size: "M",
  stock: "10",
};

export function ProductsSection() {
  const products = useAdminStore((state) => state.products);
  const addProduct = useAdminStore((state) => state.addProduct);
  const updateProduct = useAdminStore((state) => state.updateProduct);
  const toggleProductActive = useAdminStore((state) => state.toggleProductActive);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
  const [stockFilter, setStockFilter] = useState<"All" | StockState>("All");
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [newProduct, setNewProduct] = useState(INITIAL_NEW_PRODUCT);

  const filtered = products.filter((p) => {
    const totalStock = getProductTotalStock(p);
    const state = getStockState(totalStock);
    if (categoryFilter !== "All" && p.category !== categoryFilter) return false;
    if (stockFilter !== "All" && state !== stockFilter) return false;
    if (search.trim() && !p.name.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  const handleAddProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newProduct.name.trim() || !newProduct.basePrice) return;
    const now = Date.now();
    const created: AdminProduct = {
      id: `prod-${now}`,
      name: newProduct.name.trim(),
      category: newProduct.category,
      basePrice: Number(newProduct.basePrice),
      isActive: true,
      swatch: newProduct.swatch,
      variants: [
        {
          id: `v-${now}`,
          sku: `${newProduct.category.slice(0, 2).toUpperCase()}-${newProduct.color
            .slice(0, 3)
            .toUpperCase()}-${newProduct.size}`,
          color: newProduct.color,
          size: newProduct.size,
          stock: Number(newProduct.stock || 0),
        },
      ],
    };
    addProduct(created);
    setAddOpen(false);
    setNewProduct(INITIAL_NEW_PRODUCT);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6B6B6B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="pl-9 pr-3 py-2 text-xs bg-white border border-[#EAEAEA] rounded-md w-56 focus:border-[#141414] outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
            aria-label="Filter by category"
            className="text-xs border border-[#EAEAEA] rounded-md px-3 py-2 bg-white outline-none focus:border-[#141414] cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="Outerwear">Outerwear</option>
            <option value="Knitwear">Knitwear</option>
            <option value="Trousers">Trousers</option>
            <option value="Essentials">Essentials</option>
          </select>

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value as "All" | StockState)}
            aria-label="Filter by stock level"
            className="text-xs border border-[#EAEAEA] rounded-md px-3 py-2 bg-white outline-none focus:border-[#141414] cursor-pointer"
          >
            <option value="All">All Stock Levels</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#141414] text-white text-xs font-medium rounded-md hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Product
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#EAEAEA] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#FAFAFA] text-[#6B6B6B] text-[11px] uppercase tracking-wider border-b border-[#EAEAEA]">
              <tr>
                <th className="px-6 py-3 font-medium">Product</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium">Total Stock</th>
                <th className="px-6 py-3 font-medium">Variants</th>
                <th className="px-6 py-3 font-medium">Visibility</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEA]">
              {filtered.map((product) => {
                const totalStock = getProductTotalStock(product);
                const stockState = getStockState(totalStock);
                return (
                  <tr
                    key={product.id}
                    className="hover:bg-[#FAFAFA]/80 transition-colors"
                  >
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className="w-8 h-8 rounded border border-neutral-200 shrink-0"
                          style={{ backgroundColor: product.swatch }}
                        />
                        <span className="font-medium text-[#141414]">
                          {product.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-[#6B6B6B] text-xs">
                      {product.category}
                    </td>
                    <td className="px-6 py-3.5 font-medium">
                      {formatAdminCurrency(product.basePrice)}
                    </td>
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[#141414] w-6">
                          {totalStock}
                        </span>
                        <AdminStatusBadge status={stockState} />
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#6B6B6B]">
                      {product.variants.length} SKU
                      {product.variants.length !== 1 ? "s" : ""}
                    </td>
                    <td className="px-6 py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleProductActive(product.id)}
                        className={`text-xs px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                          product.isActive
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-neutral-100 text-neutral-600 border-neutral-200"
                        }`}
                      >
                        {product.isActive ? "Active" : "Hidden"}
                      </button>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          setEditingProduct({
                            ...product,
                            variants: product.variants.map((v) => ({ ...v })),
                          })
                        }
                        className="text-xs font-medium text-[#141414] hover:underline cursor-pointer"
                      >
                        Manage Stock
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manage Stock & Price Modal */}
      <ModalShell
        isOpen={Boolean(editingProduct)}
        onClose={() => setEditingProduct(null)}
        title={editingProduct ? `Manage Inventory — ${editingProduct.name}` : ""}
        subtitle="Adjust variant quantities or update the base price."
      >
        {editingProduct && (
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
                Base Price (USD)
              </label>
              <input
                type="number"
                value={editingProduct.basePrice}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    basePrice: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
              />
            </div>

            <div>
              <p className="text-xs font-medium text-[#6B6B6B] mb-2">
                Variant Stock Levels
              </p>
              <div className="border border-[#EAEAEA] rounded-md divide-y divide-[#EAEAEA]">
                {editingProduct.variants.map((variant, idx) => (
                  <div
                    key={variant.id}
                    className="px-4 py-3 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#141414]">
                        {variant.color} / {variant.size}
                      </p>
                      <p className="text-[11px] text-[#6B6B6B]">SKU: {variant.sku}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        value={variant.stock}
                        onChange={(e) => {
                          const nextVariants = [...editingProduct.variants];
                          nextVariants[idx] = {
                            ...variant,
                            stock: Math.max(0, Number(e.target.value)),
                          };
                          setEditingProduct({
                            ...editingProduct,
                            variants: nextVariants,
                          });
                        }}
                        className="w-20 px-2.5 py-1.5 text-sm text-center border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-[#EAEAEA]">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 text-xs border border-[#EAEAEA] rounded-md hover:bg-neutral-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  updateProduct(editingProduct);
                  setEditingProduct(null);
                }}
                className="px-4 py-2 text-xs bg-[#141414] text-white rounded-md hover:bg-neutral-800 cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}
      </ModalShell>

      {/* Add New Product Modal */}
      <ModalShell
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add New Product"
        subtitle="Create a catalog item with an initial variant."
      >
        <form onSubmit={handleAddProduct} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              placeholder="e.g. Brushed Alpaca Scarf"
              className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
                Category
              </label>
              <select
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    category: e.target.value as ProductCategory,
                  })
                }
                className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md bg-white outline-none focus:border-[#141414]"
              >
                <option value="Outerwear">Outerwear</option>
                <option value="Knitwear">Knitwear</option>
                <option value="Trousers">Trousers</option>
                <option value="Essentials">Essentials</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
                Base Price ($) *
              </label>
              <input
                type="number"
                required
                min="1"
                value={newProduct.basePrice}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, basePrice: e.target.value })
                }
                placeholder="145"
                className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
                Color
              </label>
              <input
                type="text"
                value={newProduct.color}
                onChange={(e) => setNewProduct({ ...newProduct, color: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
                Size
              </label>
              <input
                type="text"
                value={newProduct.size}
                onChange={(e) => setNewProduct({ ...newProduct, size: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6B6B6B] mb-1">
                Initial Stock
              </label>
              <input
                type="number"
                min="0"
                value={newProduct.stock}
                onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#EAEAEA] rounded-md focus:border-[#141414] outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-[#EAEAEA]">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="px-4 py-2 text-xs border border-[#EAEAEA] rounded-md hover:bg-neutral-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs bg-[#141414] text-white rounded-md hover:bg-neutral-800 cursor-pointer"
            >
              Create Product
            </button>
          </div>
        </form>
      </ModalShell>
    </div>
  );
}
