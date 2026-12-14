"use client";

import React, { useEffect, useState } from "react";
import {
  BatteryCharging,
  CheckCircle2,
  CreditCard,
  Gift,
  HardDrive,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  buildWhatsAppProductUrl,
  formatLkr,
  getEffectivePrice,
  getKokoInstallment,
  hasActiveDiscount,
} from "@/lib/format";
import { Product } from "@/types/product";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const [selectedStorage, setSelectedStorage] = useState<string>(
    product?.storage ?? ""
  );

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const effectivePrice = getEffectivePrice(product);
  const discounted = hasActiveDiscount(product);
  const kokoInstallment = getKokoInstallment(effectivePrice);
  const storageChoices =
    product.availableStorages && product.availableStorages.length > 0
      ? product.availableStorages
      : [product.storage];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-[#F5B82E]/25 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close specifications modal"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 dark:bg-[#0B0B0F]/90 border border-[#FDEBD0] dark:border-white/15 flex items-center justify-center text-[#0B0B0F] dark:text-white hover:text-[#D91E2A] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Studio Gallery */}
          <div className="md:col-span-5 bg-[#FBF7EE] dark:bg-[#1A1A22] p-6 sm:p-8 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-[#FDEBD0] dark:border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  product.condition === "Brand New"
                    ? "tap-gradient-bg text-white"
                    : "bg-[#0B0B0F] text-white dark:bg-white dark:text-[#0B0B0F]"
                }`}
              >
                {product.condition}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 text-[#0B0B0F] dark:text-white">
                {product.stockStatus}
              </span>
            </div>

            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-[#F7F4EC] dark:bg-[#141419] p-4 flex items-center justify-center">
              <img
                src={product.imageUrl}
                alt={product.modelName}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/10 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl tap-gradient-bg text-white flex items-center justify-center shrink-0">
                <Gift className="w-4 h-4" />
              </div>
              <p className="text-xs text-[#5B5852] dark:text-zinc-300 leading-snug">
                Includes our{" "}
                <strong className="text-[#0B0B0F] dark:text-white">
                  Kandyan Magnetic Gift Box &amp; Reusable Tote Bag
                </strong>
                .
              </p>
            </div>
          </div>

          {/* Right Specifications & KOKO Calculator */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#D91E2A] dark:text-[#F5B82E]">
                {product.series}
              </p>
              <h2
                id="product-modal-title"
                className="text-2xl sm:text-3xl font-bold text-[#0B0B0F] dark:text-white mt-1"
              >
                {product.modelName}
              </h2>

              <div className="flex items-baseline gap-3 mt-3 flex-wrap">
                <span className="text-3xl font-extrabold text-[#0B0B0F] dark:text-white">
                  {formatLkr(effectivePrice)}
                </span>
                {discounted && (
                  <>
                    <span className="text-base line-through text-[#5B5852]/70 dark:text-zinc-500">
                      {formatLkr(product.priceLkr)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#D91E2A]/12 text-[#D91E2A] dark:bg-[#F5B82E]/20 dark:text-[#F5B82E]">
                      Save {formatLkr(product.priceLkr - effectivePrice)}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Automatic KOKO 3-Installment Calculator */}
            <div className="rounded-2xl p-4 bg-gradient-to-br from-[#FBF7EE] to-[#FFF9EE] dark:from-[#1D1A18] dark:to-[#18161C] border border-[#FDEBD0] dark:border-[#F5B82E]/30 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-white">
                    KOKO 3-Installment Calculator
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold tap-gradient-bg text-white">
                  0% Interest
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                <p className="text-sm text-[#5B5852] dark:text-zinc-300">
                  Pay in 3 equal monthly payments:
                </p>
                <p className="text-xl font-extrabold tap-gradient-text">
                  {formatLkr(kokoInstallment)} / month
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                {["Today (1/3)", "Month 2 (2/3)", "Month 3 (3/3)"].map(
                  (label) => (
                    <div
                      key={label}
                      className="rounded-xl px-2.5 py-2 bg-white/90 dark:bg-black/30 border border-[#FDEBD0] dark:border-white/10 text-center"
                    >
                      <p className="text-[10px] font-medium text-[#5B5852] dark:text-zinc-400">
                        {label}
                      </p>
                      <p className="text-xs font-bold text-[#0B0B0F] dark:text-white mt-0.5">
                        {formatLkr(kokoInstallment)}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Detailed Specs Grid */}
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-2xl bg-[#FBF7EE]/70 dark:bg-white/[0.03] border border-[#FDEBD0] dark:border-white/10">
                <span className="text-[11px] uppercase tracking-wider text-[#5B5852] dark:text-zinc-400 flex items-center gap-1.5">
                  <BatteryCharging className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  Battery Health
                </span>
                <p className="font-bold text-[#0B0B0F] dark:text-white mt-1">
                  {product.series === "Accessories"
                    ? "100% Brand New Sealed"
                    : `${product.batteryHealth}% Original Battery`}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-[#FBF7EE]/70 dark:bg-white/[0.03] border border-[#FDEBD0] dark:border-white/10">
                <span className="text-[11px] uppercase tracking-wider text-[#5B5852] dark:text-zinc-400">
                  Finish &amp; Color
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className="w-4 h-4 rounded-full border border-black/15 dark:border-white/25"
                    style={{ backgroundColor: product.colorHex }}
                  />
                  <span className="font-bold text-[#0B0B0F] dark:text-white">
                    {product.colorName}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#FBF7EE]/70 dark:bg-white/[0.03] border border-[#FDEBD0] dark:border-white/10">
                <span className="text-[11px] uppercase tracking-wider text-[#5B5852] dark:text-zinc-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D91E2A] dark:text-[#F5B82E]" />
                  Warranty
                </span>
                <p className="font-bold text-[#0B0B0F] dark:text-white mt-1">
                  {product.warranty}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-[#FBF7EE]/70 dark:bg-white/[0.03] border border-[#FDEBD0] dark:border-white/10">
                <span className="text-[11px] uppercase tracking-wider text-[#5B5852] dark:text-zinc-400 flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-[#D91E2A] dark:text-[#F5B82E]" />
                  Storage Capacity
                </span>
                {product.storage === "N/A" ? (
                  <p className="font-bold text-[#0B0B0F] dark:text-white mt-1">
                    Standard Edition
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {storageChoices.map((cap) => (
                      <button
                        key={cap}
                        type="button"
                        onClick={() => setSelectedStorage(cap)}
                        className={`px-2 py-0.5 rounded-md text-xs font-bold border transition-colors cursor-pointer ${
                          selectedStorage === cap
                            ? "bg-[#0B0B0F] text-white border-[#0B0B0F] dark:bg-[#F5B82E] dark:text-[#0B0B0F] dark:border-[#F5B82E]"
                            : "bg-white dark:bg-[#141419] text-[#5B5852] dark:text-zinc-300 border-[#FDEBD0] dark:border-white/15"
                        }`}
                      >
                        {cap}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Box & Included Accessories */}
            <div className="p-3.5 rounded-2xl bg-[#FBF7EE]/70 dark:bg-white/[0.03] border border-[#FDEBD0] dark:border-white/10 text-xs sm:text-sm">
              <p className="font-semibold text-[#0B0B0F] dark:text-white">
                Box &amp; Included Accessories:
              </p>
              <p className="text-[#5B5852] dark:text-zinc-300 mt-0.5">
                {product.boxAccessories}
              </p>
            </div>

            {/* Unit Highlights */}
            {product.highlights && product.highlights.length > 0 && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {product.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-center gap-2 text-xs text-[#0B0B0F]/85 dark:text-zinc-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E] shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Instant WhatsApp Inquiry Button */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppProductUrl(
                  product,
                  selectedStorage || product.storage
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl tap-gradient-bg tap-gradient-bg-hover text-white font-bold text-sm sm:text-base shadow-lg shadow-[#D91E2A]/25 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>
                  {product.stockStatus === "Sold Out"
                    ? "Inquire Restock via WhatsApp"
                    : "Buy via WhatsApp • 070 316 7070"}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
