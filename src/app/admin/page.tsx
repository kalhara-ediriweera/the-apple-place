"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BatteryCharging,
  CheckCircle2,
  Edit3,
  LogOut,
  Moon,
  Package,
  Plus,
  RotateCcw,
  Search,
  Smartphone,
  Sparkles,
  Sun,
  Trash2,
} from "lucide-react";
import { useInventory } from "@/components/InventoryProvider";
import { ThemeLogo } from "@/components/ThemeLogo";
import { useTheme } from "@/components/ThemeProvider";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { ProductFormModal } from "@/components/admin/ProductFormModal";
import {
  ADMIN_AUTH_STORAGE_KEY,
  SERIES_OPTIONS,
  STOCK_STATUS_OPTIONS,
} from "@/lib/constants";
import {
  formatLkr,
  getEffectivePrice,
  hasActiveDiscount,
} from "@/lib/format";
import { Product, ProductInput, StockStatus } from "@/types/product";

interface AdminSession {
  email: string;
  name: string;
  token: string;
}

const SESSION_CHANGE_EVENT = "tap-admin-session-change";

function subscribeSession(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === ADMIN_AUTH_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(SESSION_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(SESSION_CHANGE_EVENT, callback);
  };
}

function getSessionSnapshot(): string | null {
  try {
    return localStorage.getItem(ADMIN_AUTH_STORAGE_KEY);
  } catch {
    return null;
  }
}

function subscribeHydration() {
  return () => {};
}

export default function AdminDashboardPage() {
  const { theme, toggleTheme, mounted } = useTheme();
  const {
    products,
    addProduct,
    editProduct,
    removeProduct,
    resetInventory,
  } = useInventory();

  const authChecked = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const rawSession = useSyncExternalStore(
    subscribeSession,
    getSessionSnapshot,
    () => null
  );

  const session = useMemo<AdminSession | null>(() => {
    if (!rawSession) return null;
    try {
      const parsed = JSON.parse(rawSession) as AdminSession;
      return parsed?.token && parsed?.email ? parsed : null;
    } catch {
      return null;
    }
  }, [rawSession]);

  const [searchQuery, setSearchQuery] = useState("");
  const [seriesFilter, setSeriesFilter] = useState<string>("All");
  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [statusBanner, setStatusBanner] = useState<string>("");

  const handleLoginSuccess = (next: AdminSession) => {
    try {
      localStorage.setItem(ADMIN_AUTH_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(ADMIN_AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event(SESSION_CHANGE_EVENT));
  };

  const stats = useMemo(() => {
    const total = products.length;
    const inStock = products.filter((p) => p.stockStatus !== "Sold Out").length;
    const brandNew = products.filter((p) => p.condition === "Brand New").length;
    const preOwned = products.filter((p) => p.condition === "Pre-Owned").length;
    const soldOut = products.filter((p) => p.stockStatus === "Sold Out").length;
    const limited = products.filter(
      (p) => p.stockStatus === "Limited Stock"
    ).length;

    return { total, inStock, brandNew, preOwned, soldOut, limited };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (seriesFilter !== "All" && p.series !== seriesFilter) return false;
      if (q) {
        const hay =
          `${p.modelName} ${p.series} ${p.colorName} ${p.storage} ${p.condition} ${p.stockStatus}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, searchQuery, seriesFilter]);

  const flashNotice = (msg: string) => {
    setStatusBanner(msg);
    setTimeout(() => setStatusBanner(""), 3500);
  };

  const handleSaveProduct = async (
    input: ProductInput,
    existingId?: string
  ) => {
    if (existingId) {
      await editProduct(existingId, input);
      flashNotice(`Updated "${input.modelName}" on the live storefront.`);
    } else {
      await addProduct(input);
      flashNotice(`Added "${input.modelName}" to the live storefront.`);
    }
  };

  const handleDelete = async (product: Product) => {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Delete "${product.modelName}" from inventory?`)
    ) {
      return;
    }
    await removeProduct(product.id);
    flashNotice(`Removed "${product.modelName}" from inventory.`);
  };

  const handleQuickStockChange = async (
    product: Product,
    nextStatus: StockStatus
  ) => {
    await editProduct(product.id, { stockStatus: nextStatus });
    flashNotice(`Stock updated: ${product.modelName} → ${nextStatus}`);
  };

  const handleToggleFeatured = async (product: Product) => {
    await editProduct(product.id, { featured: !product.featured });
    flashNotice(
      `${product.modelName} ${
        !product.featured ? "marked as Spotlight" : "removed from Spotlight"
      }.`
    );
  };

  const handleReset = async () => {
    if (
      typeof window !== "undefined" &&
      !window.confirm(
        "Reset inventory back to the 9 default Sri Lankan Apple Place listings?"
      )
    ) {
      return;
    }
    await resetInventory();
    flashNotice("Inventory restored to default showcase listings.");
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0B0B0F]">
        <div className="w-8 h-8 rounded-full border-2 border-[#D91E2A] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!session) {
    return <AdminLogin onSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#FBF7EE] dark:bg-[#0B0B0F] text-[#0B0B0F] dark:text-white transition-colors duration-300">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/90 dark:bg-[#0B0B0F]/90 border-b border-[#FDEBD0] dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link href="/" className="shrink-0">
              <ThemeLogo size="sm" />
            </Link>
            <div className="hidden sm:block pl-3 border-l border-[#FDEBD0] dark:border-white/15">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D91E2A] dark:text-[#F5B82E]">
                Admin Dashboard
              </p>
              <p className="text-xs text-[#5B5852] dark:text-zinc-400">
                Signed in as {session.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 text-xs font-semibold hover:border-[#D91E2A]/50 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Storefront</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 text-xs font-semibold cursor-pointer"
            >
              {mounted && theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#F5B82E]" />
              ) : (
                <Moon className="w-4 h-4 text-[#D91E2A]" />
              )}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#FDEBD0] dark:border-white/15 bg-white dark:bg-[#141419] text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Title & Quick Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              Inventory Control Center
            </h1>
            <p className="text-sm text-[#5B5852] dark:text-zinc-400 mt-1">
              Changes published here sync immediately to the live customer
              storefront.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 text-xs sm:text-sm font-semibold hover:border-[#D91E2A]/40 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingProduct(null);
                setFormOpen(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl tap-gradient-bg tap-gradient-bg-hover text-white font-bold text-sm shadow-lg shadow-[#D91E2A]/25 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New iPhone</span>
            </button>
          </div>
        </div>

        {/* Live Feedback Banner */}
        {statusBanner && (
          <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-200 text-sm font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusBanner}</span>
          </div>
        )}

        {/* Inventory Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl p-5 bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400">
              <span>Total Inventory</span>
              <Package className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E]" />
            </div>
            <p className="text-3xl font-extrabold">{stats.total}</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              {stats.inStock} units ready to ship
            </p>
          </div>

          <div className="rounded-2xl p-5 bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400">
              <span>Brand New vs Used</span>
              <Smartphone className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E]" />
            </div>
            <p className="text-3xl font-extrabold">
              {stats.brandNew}{" "}
              <span className="text-base font-semibold text-[#5B5852] dark:text-zinc-400">
                / {stats.preOwned}
              </span>
            </p>
            <p className="text-xs text-[#5B5852] dark:text-zinc-400">
              {stats.brandNew} Brand New • {stats.preOwned} Pre-Owned
            </p>
          </div>

          <div className="rounded-2xl p-5 bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400">
              <span>Sold Out Alerts</span>
              <AlertTriangle
                className={`w-4 h-4 ${
                  stats.soldOut > 0 ? "text-rose-500" : "text-emerald-500"
                }`}
              />
            </div>
            <p
              className={`text-3xl font-extrabold ${
                stats.soldOut > 0 ? "text-rose-600 dark:text-rose-400" : ""
              }`}
            >
              {stats.soldOut}
            </p>
            <p className="text-xs text-[#5B5852] dark:text-zinc-400">
              {stats.limited} Limited Stock unit(s)
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingProduct(null);
              setFormOpen(true);
            }}
            className="rounded-2xl p-5 tap-gradient-bg text-white text-left flex flex-col justify-between shadow-lg shadow-[#D91E2A]/20 hover:opacity-95 transition-opacity cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-white/85">
                Quick Action
              </span>
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <p className="text-lg font-extrabold">Add New Listing</p>
              <p className="text-xs text-white/80">
                Publish straight to catalog
              </p>
            </div>
          </button>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="rounded-2xl p-4 bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 flex flex-col sm:flex-row gap-3 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5B5852] dark:text-zinc-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search inventory by model, color, storage, status..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40"
            />
          </div>

          <select
            value={seriesFilter}
            onChange={(e) => setSeriesFilter(e.target.value)}
            aria-label="Filter inventory by series"
            className="px-4 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm font-medium text-[#0B0B0F] dark:text-white"
          >
            <option value="All">All Series ({products.length})</option>
            {SERIES_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Inventory Table / Responsive List */}
        <div className="rounded-3xl bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#FDEBD0] dark:border-white/10 bg-[#FBF7EE]/70 dark:bg-white/[0.03] text-[11px] uppercase tracking-wider text-[#5B5852] dark:text-zinc-400">
                  <th className="py-3.5 px-4 font-bold">Device</th>
                  <th className="py-3.5 px-4 font-bold">Specs &amp; BH</th>
                  <th className="py-3.5 px-4 font-bold">Price (LKR)</th>
                  <th className="py-3.5 px-4 font-bold">Stock Status</th>
                  <th className="py-3.5 px-4 font-bold">Spotlight</th>
                  <th className="py-3.5 px-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FDEBD0]/70 dark:divide-white/10 text-sm">
                {filteredProducts.map((product) => {
                  const effective = getEffectivePrice(product);
                  const discounted = hasActiveDiscount(product);
                  return (
                    <tr
                      key={product.id}
                      className="hover:bg-[#FBF7EE]/50 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3 min-w-[220px]">
                          <div className="w-12 h-12 rounded-xl bg-[#F7F4EC] dark:bg-[#1A1A22] border border-[#FDEBD0] dark:border-white/10 p-1 shrink-0 overflow-hidden">
                            <img
                              src={product.imageUrl}
                              alt={product.modelName}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <p className="font-bold text-[#0B0B0F] dark:text-white">
                              {product.modelName}
                            </p>
                            <p className="text-xs text-[#5B5852] dark:text-zinc-400">
                              {product.series} • {product.condition}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: product.colorHex }}
                          />
                          <span className="text-xs font-medium">
                            {product.colorName}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-xs text-[#5B5852] dark:text-zinc-400">
                          {product.storage !== "N/A" && (
                            <span className="font-semibold text-[#0B0B0F] dark:text-zinc-200">
                              {product.storage}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                            <BatteryCharging className="w-3.5 h-3.5" />
                            {product.batteryHealth}%
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <p className="font-bold">{formatLkr(effective)}</p>
                        {discounted && (
                          <p className="text-xs line-through text-[#5B5852]/70 dark:text-zinc-500">
                            {formatLkr(product.priceLkr)}
                          </p>
                        )}
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <select
                          value={product.stockStatus}
                          onChange={(e) =>
                            void handleQuickStockChange(
                              product,
                              e.target.value as StockStatus
                            )
                          }
                          aria-label={`Change stock status for ${product.modelName}`}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                            product.stockStatus === "In Stock"
                              ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                              : product.stockStatus === "Limited Stock"
                              ? "bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30"
                              : "bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30"
                          }`}
                        >
                          {STOCK_STATUS_OPTIONS.map((st) => (
                            <option
                              key={st}
                              value={st}
                              className="bg-white dark:bg-[#141419] text-[#0B0B0F] dark:text-white"
                            >
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => void handleToggleFeatured(product)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                            product.featured
                              ? "tap-gradient-bg text-white border-transparent"
                              : "bg-[#FBF7EE] dark:bg-white/5 text-[#5B5852] dark:text-zinc-400 border-[#FDEBD0] dark:border-white/10"
                          }`}
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>{product.featured ? "Featured" : "Standard"}</span>
                        </button>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(product);
                              setFormOpen(true);
                            }}
                            aria-label={`Edit ${product.modelName}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FBF7EE] dark:bg-white/5 border border-[#FDEBD0] dark:border-white/15 text-xs font-semibold hover:border-[#D91E2A]/50 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => void handleDelete(product)}
                            aria-label={`Delete ${product.modelName}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/25 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filteredProducts.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-10 text-center text-sm text-[#5B5852] dark:text-zinc-400"
                    >
                      No inventory units match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {formOpen && (
        <ProductFormModal
          key={editingProduct?.id ?? "new"}
          open={formOpen}
          editingProduct={editingProduct}
          onClose={() => {
            setFormOpen(false);
            setEditingProduct(null);
          }}
          onSave={handleSaveProduct}
        />
      )}
    </div>
  );
}
