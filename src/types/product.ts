export type ProductSeries =
  | "iPhone 16 Series"
  | "iPhone 15 Series"
  | "iPhone 14 Series"
  | "iPhone 13 Series"
  | "Accessories";

export type ProductCondition = "Brand New" | "Pre-Owned";

export type StorageCapacity = "128GB" | "256GB" | "512GB" | "1TB" | "N/A";

export type StockStatus = "In Stock" | "Limited Stock" | "Sold Out";

export interface Product {
  id: string;
  modelName: string;
  series: ProductSeries;
  condition: ProductCondition;
  batteryHealth: number;
  storage: StorageCapacity;
  availableStorages?: StorageCapacity[];
  colorName: string;
  colorHex: string;
  priceLkr: number;
  discountedPriceLkr?: number | null;
  warranty: string;
  boxAccessories: string;
  stockStatus: StockStatus;
  imageUrl: string;
  featured: boolean;
  highlights?: string[];
  updatedAt: string;
}

export type ProductInput = Omit<Product, "id" | "updatedAt">;
