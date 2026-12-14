import { promises as fs } from "fs";
import path from "path";
import { SEED_PRODUCTS } from "@/data/seed-products";
import { Product, ProductInput } from "@/types/product";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "products.json");

let inMemoryFallback: Product[] | null = null;

async function ensureSeedFile(): Promise<{
  products: Product[];
  writable: boolean;
}> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Product[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      inMemoryFallback = parsed;
      return { products: parsed, writable: true };
    }
  } catch {
    // file does not exist yet or unreadable
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(
      DATA_FILE,
      JSON.stringify(SEED_PRODUCTS, null, 2),
      "utf8"
    );
    inMemoryFallback = [...SEED_PRODUCTS];
    return { products: inMemoryFallback, writable: true };
  } catch {
    inMemoryFallback = inMemoryFallback ?? [...SEED_PRODUCTS];
    return { products: inMemoryFallback, writable: false };
  }
}

async function persistProducts(products: Product[]): Promise<boolean> {
  inMemoryFallback = products;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

export async function getAllProducts(): Promise<{
  products: Product[];
  writable: boolean;
}> {
  return ensureSeedFile();
}

export async function createProduct(
  input: ProductInput
): Promise<{ product: Product; products: Product[]; writable: boolean }> {
  const { products } = await ensureSeedFile();
  const slug = input.modelName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const newProduct: Product = {
    ...input,
    id: `tap-${slug}-${Date.now().toString(36)}`,
    updatedAt: new Date().toISOString(),
  };

  const nextProducts = [newProduct, ...products];
  const writable = await persistProducts(nextProducts);
  return { product: newProduct, products: nextProducts, writable };
}

export async function updateProduct(
  id: string,
  patch: Partial<ProductInput>
): Promise<{
  product: Product | null;
  products: Product[];
  writable: boolean;
}> {
  const { products } = await ensureSeedFile();
  let updated: Product | null = null;

  const nextProducts = products.map((item) => {
    if (item.id !== id) return item;
    updated = {
      ...item,
      ...patch,
      id: item.id,
      updatedAt: new Date().toISOString(),
    };
    return updated;
  });

  const writable = updated ? await persistProducts(nextProducts) : true;
  return { product: updated, products: nextProducts, writable };
}

export async function deleteProduct(
  id: string
): Promise<{ deleted: boolean; products: Product[]; writable: boolean }> {
  const { products } = await ensureSeedFile();
  const nextProducts = products.filter((item) => item.id !== id);
  const deleted = nextProducts.length !== products.length;
  const writable = deleted ? await persistProducts(nextProducts) : true;
  return { deleted, products: nextProducts, writable };
}

export async function resetProductsToSeed(): Promise<{
  products: Product[];
  writable: boolean;
}> {
  const nextProducts = [...SEED_PRODUCTS];
  const writable = await persistProducts(nextProducts);
  return { products: nextProducts, writable };
}
