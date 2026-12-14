"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpDown, Search, SlidersHorizontal, X } from "lucide-react";
import { useInventory } from "@/components/InventoryProvider";
import { LiyaVelaDivider } from "@/components/KandyanMotifs";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { CONDITION_OPTIONS, SERIES_OPTIONS } from "@/lib/constants";
import { getEffectivePrice, matchesSearchQuery } from "@/lib/format";
import { Product, ProductCondition, ProductSeries } from "@/types/product";

type SeriesFilter = "All" | ProductSeries;
type ConditionFilter = "All" | ProductCondition;
type SortOption = "featured" | "price-asc" | "price-desc" | "battery-desc";

interface CatalogSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectProduct?: (product: Product) => void;
}

const SERIES_TABS: SeriesFilter[] = ["All", ...SERIES_OPTIONS];
const CONDITION_TABS: ConditionFilter[] = ["All", ...CONDITION_OPTIONS];

export function CatalogSection({
  searchQuery,
  onSearchChange,
  onSelectProduct,
}: CatalogSectionProps) {
  const { products, loading } = useInventory();
  const [selectedSeries, setSelectedSeries] = useState<SeriesFilter>("All");
  const [selectedCondition, setSelectedCondition] =
    useState<ConditionFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [internalProduct, setInternalProduct] = useState<Product | null>(null);

  const handleOpenProduct = (product: Product) => {
    if (onSelectProduct) {
      onSelectProduct(product);
    } else {
      setInternalProduct(product);
    }
  };

  const seriesCounts = useMemo(() => {
    const map: Record<string, number> = { All: products.length };
    for (const s of SERIES_OPTIONS) map[s] = 0;
    for (const p of products) {
      map[p.series] = (map[p.series] ?? 0) + 1;
    }
    return map;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      if (selectedSeries !== "All" && item.series !== selectedSeries) {
        return false;
      }
      if (selectedCondition !== "All" && item.condition !== selectedCondition) {
        return false;
      }
      if (q && !matchesSearchQuery(item, q)) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") {
        return getEffectivePrice(a) - getEffectivePrice(b);
      }
      if (sortBy === "price-desc") {
        return getEffectivePrice(b) - getEffectivePrice(a);
      }
      if (sortBy === "battery-desc") {
        return b.batteryHealth - a.batteryHealth;
      }
      // featured first, then sold out last, then newest
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if ((a.stockStatus === "Sold Out") !== (b.stockStatus === "Sold Out")) {
        return a.stockStatus === "Sold Out" ? 1 : -1;
      }
      return getEffectivePrice(b) - getEffectivePrice(a);
    });
  }, [products, selectedSeries, selectedCondition, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedSeries("All");
    setSelectedCondition("All");
    setSortBy("featured");
    onSearchChange("");
  };

  return (
    <section
      id="iphones"
      className="py-16 sm:py-24 bg-white dark:bg-[#0B0B0F] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Heading */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <LiyaVelaDivider />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D91E2A] dark:text-[#F5B82E]">
            Live Showroom Inventory
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B0B0F] dark:text-white"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Curated iPhone Collection
          </h2>
          <p className="text-sm sm:text-base text-[#5B5852] dark:text-zinc-300">
            Every unit undergoes multi-point diagnostic inspection, carries an
            authentic battery health guarantee, and comes with our custom
            Kandyan Magnetic Gift Box or Canvas Tote.
          </p>
        </div>

        {/* Interactive Filter & Sort Controls */}
        <div className="rounded-3xl p-4 sm:p-6 bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 space-y-4">
          {/* Series Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {SERIES_TABS.map((series) => {
              const active = selectedSeries === series;
              return (
                <button
                  key={series}
                  type="button"
                  onClick={() => setSelectedSeries(series)}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                    active
                      ? "tap-gradient-bg text-white border-transparent shadow-md shadow-[#D91E2A]/20"
                      : "bg-white dark:bg-[#0B0B0F] text-[#0B0B0F] dark:text-zinc-200 border-[#FDEBD0] dark:border-white/10 hover:border-[#D91E2A]/50 dark:hover:border-[#F5B82E]/50"
                  }`}
                >
                  <span>{series}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      active
                        ? "bg-white/25 text-white"
                        : "bg-[#FBF7EE] dark:bg-white/10 text-[#5B5852] dark:text-zinc-300"
                    }`}
                  >
                    {seriesCounts[series] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Condition Filter + Search Input + Sort Select */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-[#FDEBD0] dark:border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B5852] dark:text-zinc-400 mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Condition:
              </span>
              {CONDITION_TABS.map((cond) => {
                const active = selectedCondition === cond;
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setSelectedCondition(cond)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? "bg-[#0B0B0F] text-white border-[#0B0B0F] dark:bg-[#F5B82E] dark:text-[#0B0B0F] dark:border-[#F5B82E]"
                        : "bg-white dark:bg-[#0B0B0F] text-[#0B0B0F]/80 dark:text-zinc-300 border-[#FDEBD0] dark:border-white/10 hover:border-[#D91E2A]/40"
                    }`}
                  >
                    {cond}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              {/* Inline Mobile/Catalog Search */}
              <div className="relative flex-1 sm:w-56">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5B5852] dark:text-zinc-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Filter model, color, GB..."
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-white dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/10 text-xs sm:text-sm text-[#0B0B0F] dark:text-white placeholder:text-[#5B5852]/70 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange("")}
                    aria-label="Clear filter search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5B5852] hover:text-[#D91E2A]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort Selector */}
              <div className="relative flex items-center">
                <ArrowUpDown className="w-3.5 h-3.5 absolute left-3 text-[#D91E2A] dark:text-[#F5B82E] pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort iPhone listings"
                  className="w-full sm:w-auto pl-8 pr-8 py-2 rounded-xl bg-white dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/10 text-xs sm:text-sm font-medium text-[#0B0B0F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40 cursor-pointer"
                >
                  <option value="featured">Sort: Spotlight &amp; Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="battery-desc">Battery Health: Highest</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {loading && products.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-[460px] rounded-3xl bg-[#FBF7EE] dark:bg-[#141419] animate-pulse border border-[#FDEBD0] dark:border-white/10"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl p-12 text-center bg-[#FBF7EE] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 space-y-4">
            <p className="text-lg font-bold text-[#0B0B0F] dark:text-white">
              No devices match your current filter
            </p>
            <p className="text-sm text-[#5B5852] dark:text-zinc-400">
              Try clearing your search or switching series/condition filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full tap-gradient-bg text-white text-sm font-semibold cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewSpecs={handleOpenProduct}
              />
            ))}
          </div>
        )}
      </div>

      {/* Fallback Modal when CatalogSection is rendered standalone */}
      {!onSelectProduct && (
        <ProductDetailModal
          key={internalProduct?.id ?? "closed"}
          product={internalProduct}
          onClose={() => setInternalProduct(null)}
        />
      )}
    </section>
  );
}
