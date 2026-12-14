"use client";

import React, { useState } from "react";
import { ImagePlus, Sparkles, Upload, X } from "lucide-react";
import {
  APPLE_COLOR_PRESETS,
  CONDITION_OPTIONS,
  IPHONE_STORAGE_PILLS,
  SERIES_OPTIONS,
  STOCK_STATUS_OPTIONS,
  STORAGE_OPTIONS,
} from "@/lib/constants";
import { formatLkr, getKokoInstallment } from "@/lib/format";
import {
  Product,
  ProductCondition,
  ProductInput,
  ProductSeries,
  StockStatus,
  StorageCapacity,
} from "@/types/product";

interface ProductFormModalProps {
  open: boolean;
  editingProduct: Product | null;
  onClose: () => void;
  onSave: (input: ProductInput, existingId?: string) => Promise<void>;
}

const STUDIO_IMAGE_PRESETS = [
  {
    label: "16 Pro Max (Desert)",
    url: "/images/products/iphone-16-pro-max-desert.jpg",
  },
  {
    label: "16 Pro (Natural)",
    url: "/images/products/iphone-16-pro-natural.jpg",
  },
  {
    label: "16 (Ultramarine)",
    url: "/images/products/iphone-16-ultramarine.jpg",
  },
  {
    label: "15 Pro Max (Black)",
    url: "/images/products/iphone-15-pro-max-black.jpg",
  },
  {
    label: "15 Pro (Blue)",
    url: "/images/products/iphone-15-pro-blue.jpg",
  },
  { label: "15 (Pink)", url: "/images/products/iphone-15-pink.jpg" },
  {
    label: "14 Pro Max (Purple)",
    url: "/images/products/iphone-14-pro-max-purple.jpg",
  },
  {
    label: "13 (Midnight)",
    url: "/images/products/iphone-13-midnight.jpg",
  },
  { label: "AirPods Pro 2", url: "/images/products/airpods-pro-2.jpg" },
];

const INITIAL_FORM: ProductInput = {
  modelName: "",
  series: "iPhone 15 Series",
  condition: "Pre-Owned",
  batteryHealth: 95,
  storage: "256GB",
  availableStorages: ["256GB"],
  colorName: "Natural Titanium",
  colorHex: "#8E8B82",
  priceLkr: 285000,
  discountedPriceLkr: null,
  warranty: "Phone-to-Phone 12 Day Warranty & 1 Year Software Warranty",
  boxAccessories:
    "Original Box, USB-C Cable, Magnetic Gift Box or Canvas Tote",
  stockStatus: "In Stock",
  imageUrl: "/images/products/iphone-16-pro-natural.jpg",
  featured: false,
  highlights: [
    "100% Genuine Apple Unit",
    "3uTools Verified Diagnostic Pass",
    "KOKO 3-Installment Eligible",
    "Magnetic Gift Box or Canvas Tote Included",
  ],
};

/**
 * Compresses an uploaded image file to a clean <= 800x800 JPEG Data URL for storage persistence.
 */
function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file"));
      img.onload = () => {
        const maxDim = 800;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.fillStyle = "#F7F4EC";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function buildInitialForm(editingProduct: Product | null): ProductInput {
  if (!editingProduct) return INITIAL_FORM;
  return {
    modelName: editingProduct.modelName,
    series: editingProduct.series,
    condition: editingProduct.condition,
    batteryHealth: editingProduct.batteryHealth,
    storage: editingProduct.storage,
    availableStorages: editingProduct.availableStorages ?? [
      editingProduct.storage,
    ],
    colorName: editingProduct.colorName,
    colorHex: editingProduct.colorHex,
    priceLkr: editingProduct.priceLkr,
    discountedPriceLkr: editingProduct.discountedPriceLkr ?? null,
    warranty: editingProduct.warranty,
    boxAccessories: editingProduct.boxAccessories,
    stockStatus: editingProduct.stockStatus,
    imageUrl: editingProduct.imageUrl,
    featured: editingProduct.featured,
    highlights: editingProduct.highlights ?? INITIAL_FORM.highlights,
  };
}

export function ProductFormModal({
  open,
  editingProduct,
  onClose,
  onSave,
}: ProductFormModalProps) {
  const [form, setForm] = useState<ProductInput>(() =>
    buildInitialForm(editingProduct)
  );
  const [saving, setSaving] = useState(false);
  const [uploadError, setUploadError] = useState("");

  if (!open) return null;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError("");
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setForm((prev) => ({ ...prev, imageUrl: dataUrl }));
    } catch {
      setUploadError("Could not process image file. Please try JPG or PNG.");
    }
  };

  const toggleAvailableStorage = (cap: StorageCapacity) => {
    setForm((prev) => {
      const current = prev.availableStorages ?? [prev.storage];
      const exists = current.includes(cap);
      let next = exists
        ? current.filter((c) => c !== cap)
        : [...current, cap];
      if (!next.includes(prev.storage) && prev.storage !== "N/A") {
        next = [prev.storage, ...next];
      }
      return { ...prev, availableStorages: next };
    });
  };

  const effectivePrice =
    form.discountedPriceLkr &&
    form.discountedPriceLkr > 0 &&
    form.discountedPriceLkr < form.priceLkr
      ? form.discountedPriceLkr
      : form.priceLkr;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.modelName.trim()) return;
    setSaving(true);
    try {
      await onSave(form, editingProduct?.id);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={editingProduct ? "Edit product" : "Add new product"}
    >
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-[#F5B82E]/25 shadow-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-[#FDEBD0] dark:border-white/10 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#D91E2A] dark:text-[#F5B82E]">
              Inventory Management
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0B0B0F] dark:text-white">
              {editingProduct
                ? `Edit ${editingProduct.modelName}`
                : "Add New iPhone / Product"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product form"
            className="w-9 h-9 rounded-full border border-[#FDEBD0] dark:border-white/15 flex items-center justify-center text-[#0B0B0F] dark:text-white hover:text-[#D91E2A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Model Name & Series */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="prod-model"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Model Name *
              </label>
              <input
                id="prod-model"
                type="text"
                required
                value={form.modelName}
                onChange={(e) =>
                  setForm((p) => ({ ...p, modelName: e.target.value }))
                }
                placeholder="e.g., iPhone 15 Pro Max"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="prod-series"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Series *
              </label>
              <select
                id="prod-series"
                value={form.series}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    series: e.target.value as ProductSeries,
                  }))
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A]/40"
              >
                {SERIES_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Condition, Battery Health, Storage, Stock Status */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="space-y-1.5">
              <label
                htmlFor="prod-condition"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Condition
              </label>
              <select
                id="prod-condition"
                value={form.condition}
                onChange={(e) => {
                  const nextCond = e.target.value as ProductCondition;
                  setForm((p) => ({
                    ...p,
                    condition: nextCond,
                    batteryHealth: nextCond === "Brand New" ? 100 : p.batteryHealth,
                  }));
                }}
                className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white"
              >
                {CONDITION_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="prod-bh"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Battery Health %
              </label>
              <input
                id="prod-bh"
                type="number"
                min={1}
                max={100}
                required
                value={form.batteryHealth}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    batteryHealth: Number(e.target.value),
                  }))
                }
                className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="prod-storage"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Primary Storage
              </label>
              <select
                id="prod-storage"
                value={form.storage}
                onChange={(e) => {
                  const val = e.target.value as StorageCapacity;
                  setForm((p) => ({
                    ...p,
                    storage: val,
                    availableStorages: val === "N/A" ? [] : [val],
                  }));
                }}
                className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white"
              >
                {STORAGE_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="prod-stock"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Stock Status
              </label>
              <select
                id="prod-stock"
                value={form.stockStatus}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    stockStatus: e.target.value as StockStatus,
                  }))
                }
                className="w-full px-3 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white"
              >
                {STOCK_STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Available Storage Pills Selector */}
          {form.storage !== "N/A" && (
            <div className="space-y-1.5">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400">
                Available Storage Pills Displayed on Card
              </span>
              <div className="flex flex-wrap gap-2">
                {IPHONE_STORAGE_PILLS.map((cap) => {
                  const selected = (form.availableStorages ?? []).includes(cap);
                  return (
                    <button
                      key={cap}
                      type="button"
                      onClick={() => toggleAvailableStorage(cap)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#0B0B0F] text-white border-[#0B0B0F] dark:bg-[#F5B82E] dark:text-[#0B0B0F] dark:border-[#F5B82E]"
                          : "bg-[#FBF7EE] dark:bg-[#0B0B0F] text-[#5B5852] dark:text-zinc-400 border-[#FDEBD0] dark:border-white/10"
                      }`}
                    >
                      {cap}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Color Name & Hex Swatch */}
          <div className="space-y-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="prod-color-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
                >
                  Color Name
                </label>
                <input
                  id="prod-color-name"
                  type="text"
                  required
                  value={form.colorName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, colorName: e.target.value }))
                  }
                  placeholder="e.g., Desert Titanium"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="prod-color-hex"
                  className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
                >
                  Color Hex Swatch
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    aria-label="Pick swatch color"
                    value={form.colorHex}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, colorHex: e.target.value }))
                    }
                    className="w-11 h-10 rounded-xl border border-[#FDEBD0] dark:border-white/15 bg-transparent cursor-pointer"
                  />
                  <input
                    id="prod-color-hex"
                    type="text"
                    value={form.colorHex}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, colorHex: e.target.value }))
                    }
                    className="flex-1 px-3 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm font-mono text-[#0B0B0F] dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Quick Apple Color Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {APPLE_COLOR_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() =>
                    setForm((p) => ({
                      ...p,
                      colorName: preset.name,
                      colorHex: preset.hex,
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/10 hover:border-[#D91E2A]/50 text-[#0B0B0F] dark:text-zinc-200 cursor-pointer"
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/15"
                    style={{ backgroundColor: preset.hex }}
                  />
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing in LKR */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="prod-price"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Price in LKR (Rs.) *
              </label>
              <input
                id="prod-price"
                type="number"
                min={1000}
                step={500}
                required
                value={form.priceLkr}
                onChange={(e) =>
                  setForm((p) => ({ ...p, priceLkr: Number(e.target.value) }))
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm font-semibold text-[#0B0B0F] dark:text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="prod-discount"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Discounted Sale Price (LKR, Optional)
              </label>
              <input
                id="prod-discount"
                type="number"
                min={0}
                step={500}
                value={form.discountedPriceLkr ?? ""}
                onChange={(e) =>
                  setForm((p) => ({
                    ...p,
                    discountedPriceLkr: e.target.value
                      ? Number(e.target.value)
                      : null,
                  }))
                }
                placeholder="Leave blank if no discount"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm font-semibold text-[#0B0B0F] dark:text-white"
              />
            </div>
          </div>

          <div className="px-4 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-white/[0.04] border border-[#FDEBD0] dark:border-white/10 text-xs flex flex-wrap items-center justify-between gap-2">
            <span className="text-[#5B5852] dark:text-zinc-300">
              Storefront Display:{" "}
              <strong className="text-[#0B0B0F] dark:text-white">
                {formatLkr(effectivePrice)}
              </strong>
            </span>
            <span className="font-semibold text-[#D91E2A] dark:text-[#F5B82E]">
              Auto KOKO 3x: {formatLkr(getKokoInstallment(effectivePrice))}/mo
            </span>
          </div>

          {/* Warranty & Box Accessories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="prod-warranty"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Warranty Details
              </label>
              <input
                id="prod-warranty"
                type="text"
                required
                value={form.warranty}
                onChange={(e) =>
                  setForm((p) => ({ ...p, warranty: e.target.value }))
                }
                placeholder="e.g., Phone-to-Phone 12 Day Warranty & 1 Year Software Warranty"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="prod-box"
                className="block text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400"
              >
                Box &amp; Accessories
              </label>
              <input
                id="prod-box"
                type="text"
                value={form.boxAccessories}
                onChange={(e) =>
                  setForm((p) => ({ ...p, boxAccessories: e.target.value }))
                }
                placeholder="Original Box, USB-C Cable, Magnetic Gift Box or Canvas Tote"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/15 text-sm text-[#0B0B0F] dark:text-white"
              />
            </div>
          </div>

          {/* Product Image Upload / URL + Preview */}
          <div className="rounded-2xl p-4 bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5B5852] dark:text-zinc-400 flex items-center gap-1.5">
                <ImagePlus className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E]" />
                Product Image (Upload File or Enter URL)
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="w-24 h-24 rounded-2xl bg-[#F7F4EC] dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 overflow-hidden shrink-0 p-1.5">
                <img
                  src={form.imageUrl}
                  alt="Product preview"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>

              <div className="flex-1 w-full space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 text-xs font-bold text-[#0B0B0F] dark:text-white hover:border-[#D91E2A] cursor-pointer">
                    <Upload className="w-3.5 h-3.5 text-[#D91E2A] dark:text-[#F5B82E]" />
                    <span>Upload Photo (Base64)</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, imageUrl: e.target.value }))
                  }
                  placeholder="/images/products/... or https://..."
                  aria-label="Product image URL"
                  className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-[#141419] border border-[#FDEBD0] dark:border-white/15 text-xs text-[#0B0B0F] dark:text-white"
                />
                {uploadError && (
                  <p className="text-xs text-rose-500">{uploadError}</p>
                )}
              </div>
            </div>

            {/* Studio Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {STUDIO_IMAGE_PRESETS.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() =>
                    setForm((p) => ({ ...p, imageUrl: preset.url }))
                  }
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer transition-colors ${
                    form.imageUrl === preset.url
                      ? "bg-[#0B0B0F] text-white border-[#0B0B0F] dark:bg-[#F5B82E] dark:text-[#0B0B0F]"
                      : "bg-white dark:bg-[#141419] text-[#5B5852] dark:text-zinc-300 border-[#FDEBD0] dark:border-white/10"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Spotlight Toggle */}
          <label className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#FBF7EE] dark:bg-[#0B0B0F] border border-[#FDEBD0] dark:border-white/10 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#D91E2A] dark:text-[#F5B82E]" />
              <div>
                <p className="text-sm font-bold text-[#0B0B0F] dark:text-white">
                  Featured Spotlight Unit
                </p>
                <p className="text-xs text-[#5B5852] dark:text-zinc-400">
                  Prioritizes this listing at the top of the storefront with a
                  Spotlight badge.
                </p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) =>
                setForm((p) => ({ ...p, featured: e.target.checked }))
              }
              className="w-5 h-5 accent-[#D91E2A] cursor-pointer"
            />
          </label>

          {/* Submit Row */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#FDEBD0] dark:border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#FBF7EE] dark:bg-white/5 border border-[#FDEBD0] dark:border-white/15 text-sm font-semibold text-[#0B0B0F] dark:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl tap-gradient-bg tap-gradient-bg-hover text-white font-bold text-sm shadow-lg shadow-[#D91E2A]/25 disabled:opacity-60 cursor-pointer"
            >
              {saving
                ? "Saving..."
                : editingProduct
                ? "Save Changes"
                : "Publish to Storefront"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
