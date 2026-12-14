import { STORE_INFO } from "@/lib/constants";
import { Product } from "@/types/product";

/**
 * Formats an integer LKR amount as `Rs. 285,000`.
 */
export function formatLkr(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `Rs. ${safe.toLocaleString("en-US")}`;
}

/**
 * Returns the active selling price (uses discountedPriceLkr if valid and lower than priceLkr).
 */
export function getEffectivePrice(
  product: Pick<Product, "priceLkr" | "discountedPriceLkr">
): number {
  if (
    typeof product.discountedPriceLkr === "number" &&
    product.discountedPriceLkr > 0 &&
    product.discountedPriceLkr < product.priceLkr
  ) {
    return product.discountedPriceLkr;
  }
  return product.priceLkr;
}

/**
 * Computes monthly KOKO 3-installment amount (Price / 3).
 */
export function getKokoInstallment(priceLkr: number): number {
  return Math.round(priceLkr / 3);
}

export function hasActiveDiscount(
  product: Pick<Product, "priceLkr" | "discountedPriceLkr">
): boolean {
  return (
    typeof product.discountedPriceLkr === "number" &&
    product.discountedPriceLkr > 0 &&
    product.discountedPriceLkr < product.priceLkr
  );
}

/**
 * Builds a pre-filled WhatsApp product order URL targeting 070 316 7070.
 */
export function buildWhatsAppProductUrl(
  product: Product,
  selectedStorage?: string
): string {
  const effectivePrice = getEffectivePrice(product);
  const storageLabel = selectedStorage || product.storage;
  const batteryText =
    product.series === "Accessories"
      ? "100% Genuine Apple"
      : `${product.batteryHealth}% Battery Health`;

  const lines = [
    `Hello The Apple Place!`,
    `I would like to inquire / order:`,
    `• Model: ${product.modelName}`,
    storageLabel !== "N/A" ? `• Storage: ${storageLabel}` : null,
    `• Color: ${product.colorName}`,
    `• Condition: ${product.condition} (${batteryText})`,
    `• Listed Price: ${formatLkr(effectivePrice)}`,
    `• KOKO 3x Plan: ${formatLkr(getKokoInstallment(effectivePrice))}/mo`,
    ``,
    `Please confirm availability and pickup/delivery options.`,
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    lines
  )}`;
}

export interface ExchangeQuotePayload {
  currentModel: string;
  storage: string;
  batteryHealth: number;
  condition: string;
  targetModel?: string;
  estimatedMin: number;
  estimatedMax: number;
}

/**
 * Builds a pre-filled WhatsApp Exchange / Trade-In Quote URL targeting 070 316 7070.
 */
export function buildWhatsAppExchangeUrl(payload: ExchangeQuotePayload): string {
  const lines = [
    `Hello The Apple Place!`,
    `I'd like an Exchange / Trade-In quote for my device:`,
    `• Current Device: ${payload.currentModel}`,
    `• Storage: ${payload.storage}`,
    `• Battery Health: ${payload.batteryHealth}%`,
    `• Condition: ${payload.condition}`,
    `• Site Estimate: ${formatLkr(payload.estimatedMin)} – ${formatLkr(
      payload.estimatedMax
    )}`,
    payload.targetModel
      ? `• Upgrading To: ${payload.targetModel}`
      : `• Upgrading To: Looking for recommendations`,
    ``,
    `Please let me know the next steps for physical inspection!`,
  ].join("\n");

  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    lines
  )}`;
}

/**
 * Builds a general WhatsApp inquiry link targeting 070 316 7070.
 */
export function buildWhatsAppGeneralUrl(customMessage?: string): string {
  const text =
    customMessage ||
    "Hello The Apple Place! I'm interested in purchasing an iPhone. Could you please assist me?";
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}

/**
 * Matches a product against a multi-word live search query across model, series, color, storage, and condition.
 */
export function matchesSearchQuery(product: Product, query: string): boolean {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) return true;
  const haystack =
    `${product.modelName} ${product.series} ${product.colorName} ${product.storage} ${product.condition}`.toLowerCase();
  return tokens.every((token) => haystack.includes(token));
}
