import {
  ProductCondition,
  ProductSeries,
  StockStatus,
  StorageCapacity,
} from "@/types/product";

export const STORE_INFO = {
  name: "The Apple Place",
  tagline: "Your Trusted iPhone Destination",
  phoneDisplay: "070 316 7070",
  whatsappNumber: "94703167070",
  email: "TheApplePlace.info@gmail.com",
  website: "www.Theappleplace.lk",
  location: "Tangalle, Sri Lanka • Islandwide Insured Delivery",
} as const;

export const SERIES_OPTIONS: ProductSeries[] = [
  "iPhone 16 Series",
  "iPhone 15 Series",
  "iPhone 14 Series",
  "iPhone 13 Series",
  "Accessories",
];

export const CONDITION_OPTIONS: ProductCondition[] = [
  "Brand New",
  "Pre-Owned",
];

export const STORAGE_OPTIONS: StorageCapacity[] = [
  "128GB",
  "256GB",
  "512GB",
  "1TB",
  "N/A",
];

export const IPHONE_STORAGE_PILLS: StorageCapacity[] = [
  "128GB",
  "256GB",
  "512GB",
  "1TB",
];

export const STOCK_STATUS_OPTIONS: StockStatus[] = [
  "In Stock",
  "Limited Stock",
  "Sold Out",
];

export const APPLE_COLOR_PRESETS = [
  { name: "Desert Titanium", hex: "#C8A882" },
  { name: "Natural Titanium", hex: "#8E8B82" },
  { name: "Black Titanium", hex: "#2A2A2E" },
  { name: "White Titanium", hex: "#F2F1ED" },
  { name: "Blue Titanium", hex: "#3B4B59" },
  { name: "Ultramarine", hex: "#4F69C6" },
  { name: "Teal", hex: "#4A8F8D" },
  { name: "Pink", hex: "#F3C6D0" },
  { name: "Deep Purple", hex: "#594F63" },
  { name: "Midnight", hex: "#1F242D" },
  { name: "Starlight", hex: "#EAE5DC" },
  { name: "White", hex: "#F5F5F7" },
] as const;

export const INVENTORY_STORAGE_KEY = "tap_inventory_v2";
export const THEME_STORAGE_KEY = "tap_theme";
export const ADMIN_AUTH_STORAGE_KEY = "tap_admin_session_v2";

export const STANDARD_WARRANTY =
  "Phone-to-Phone 12 Day Warranty & 1 Year Software Warranty";
export const STANDARD_PACKAGING = "Magnetic Gift Box or Canvas Tote";
