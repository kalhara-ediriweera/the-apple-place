"use client";

import React from "react";
import {
  BatteryCharging,
  Eye,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { IPHONE_STORAGE_PILLS } from "@/lib/constants";
import {
  buildWhatsAppProductUrl,
  formatLkr,
  getEffectivePrice,
  getKokoInstallment,
  hasActiveDiscount,
} from "@/lib/format";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  onViewSpecs: (product: Product) => void;
}

export function ProductCard({ product, onViewSpecs }: ProductCardProps) {
  const effectivePrice = getEffectivePrice(product);
  const discounted = hasActiveDiscount(product);
  const kokoMonthly = getKokoInstallment(effectivePrice);
  const isSoldOut = product.stockStatus === "Sold Out";
  const isAccessory = product.series === "Accessories";

  const storageList =
    product.storage === "N/A"
      ? []
      : product.availableStorages && product.availableStorages.length > 0
      ? product.availableStorages
      : IPHONE_STORAGE_PILLS.includes(product.storage)
      ? IPHONE_STORAGE_PILLS
      : [product.storage];

  const stockBadgeStyles =
    product.stockStatus === "In Stock"
      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
      : product.stockStatus === "Limited Stock"
      ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30"
      : "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30";

  const bhColor =
    product.batteryHealth >= 95
      ? "text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border-emerald-500/30"
      : "text-amber-700 dark:text-amber-300 bg-amber-500/12 border-amber-500/30";

  return (
    <article className="group flex flex-col rounded-3xl bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 overflow-hidden transition-all duration-300 hover:-translate-y-1 tap-luxury-shadow">
      {/* Studio Image Showcase */}
      <div className="relative aspect-square bg-[#F7F4EC] dark:bg-[#1A1A22] overflow-hidden p-4">
        <img
          src={product.imageUrl}
          alt={`${product.modelName} ${product.colorName}`}
          className={`w-full h-full object-contain rounded-2xl transition-transform duration-500 group-hover:scale-105 ${
            isSoldOut ? "opacity-60 grayscale-[35%]" : ""
          }`}
        />

        {/* Top Badges: Condition + Battery Health */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide shadow-xs ${
                product.condition === "Brand New"
                  ? "tap-gradient-bg text-white"
                  : "bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F]"
              }`}
            >
              {product.condition}
            </span>
            {product.featured && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-semibold bg-white/95 dark:bg-[#0B0B0F]/90 text-[#D91E2A] dark:text-[#F5B82E] border border-[#FDEBD0] dark:border-[#F5B82E]/30 shadow-xs">
                <Sparkles className="w-3 h-3" />
                Spotlight
              </span>
            )}
          </div>

          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md ${bhColor}`}
          >
            <BatteryCharging className="w-3.5 h-3.5" />
            {isAccessory ? "100% Genuine" : `${product.batteryHealth}% BH`}
          </span>
        </div>

        {/* Bottom Stock Pill */}
        <div className="absolute bottom-3.5 left-3.5">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-md ${stockBadgeStyles}`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                product.stockStatus === "In Stock"
                  ? "bg-emerald-500"
                  : product.stockStatus === "Limited Stock"
                  ? "bg-amber-500"
                  : "bg-rose-500"
              }`}
            />
            {product.stockStatus}
          </span>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col justify-between p-5 space-y-4">
        <div className="space-y-3">
          {/* Series & Color Swatch */}
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold uppercase tracking-wider text-[#D91E2A] dark:text-[#F5B82E]">
              {product.series}
            </span>
            <div className="flex items-center gap-1.5 text-[#5B5852] dark:text-zinc-300 font-medium">
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/15 dark:border-white/25 shadow-xs shrink-0"
                style={{ backgroundColor: product.colorHex }}
                title={product.colorName}
              />
              <span className="truncate max-w-[125px]">{product.colorName}</span>
            </div>
          </div>

          {/* Model Name */}
          <h3 className="text-xl font-bold text-[#0B0B0F] dark:text-white leading-snug">
            {product.modelName}
          </h3>

          {/* Storage Pills */}
          {storageList.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              {storageList.map((cap) => {
                const isSelected = cap === product.storage;
                return (
                  <span
                    key={cap}
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-colors ${
                      isSelected
                        ? "bg-[#0B0B0F] text-white border-[#0B0B0F] dark:bg-[#F5B82E] dark:text-[#0B0B0F] dark:border-[#F5B82E]"
                        : "bg-[#FBF7EE] dark:bg-white/5 text-[#5B5852] dark:text-zinc-400 border-[#FDEBD0] dark:border-white/10"
                    }`}
                  >
                    {cap}
                  </span>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-[#5B5852] dark:text-zinc-400">
              {product.warranty}
            </p>
          )}
        </div>

        {/* Pricing + KOKO + CTAs */}
        <div className="pt-3 border-t border-[#FDEBD0] dark:border-white/10 space-y-3.5">
          <div>
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <span className="text-2xl font-extrabold tracking-tight text-[#0B0B0F] dark:text-white">
                {formatLkr(effectivePrice)}
              </span>
              {discounted && (
                <span className="text-sm line-through text-[#5B5852]/70 dark:text-zinc-500">
                  {formatLkr(product.priceLkr)}
                </span>
              )}
            </div>
            <p className="text-xs text-[#5B5852] dark:text-zinc-400 mt-0.5">
              Or{" "}
              <span className="font-semibold text-[#D91E2A] dark:text-[#F5B82E]">
                3 × {formatLkr(kokoMonthly)}
              </span>{" "}
              via KOKO
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onViewSpecs(product)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-white/5 border border-[#FDEBD0] dark:border-white/15 text-xs sm:text-sm font-semibold text-[#0B0B0F] dark:text-white hover:border-[#D91E2A]/60 dark:hover:border-[#F5B82E]/60 transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>View Specs</span>
            </button>

            <a
              href={buildWhatsAppProductUrl(product)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                isSoldOut
                  ? "bg-zinc-200 dark:bg-white/10 text-[#0B0B0F] dark:text-white hover:bg-zinc-300 dark:hover:bg-white/15"
                  : "tap-gradient-bg tap-gradient-bg-hover text-white shadow-md shadow-[#D91E2A]/20"
              }`}
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{isSoldOut ? "Pre-Book" : "Order on WA"}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
