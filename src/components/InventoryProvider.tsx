"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { SEED_PRODUCTS } from "@/data/seed-products";
import { INVENTORY_STORAGE_KEY } from "@/lib/constants";
import { Product, ProductInput } from "@/types/product";

interface InventoryContextValue {
  products: Product[];
  loading: boolean;
  addProduct: (input: ProductInput) => Promise<Product>;
  editProduct: (id: string, patch: Partial<ProductInput>) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
  resetInventory: () => Promise<void>;
  refreshInventory: () => Promise<void>;
}

const InventoryContext = createContext<InventoryContextValue>({
  products: SEED_PRODUCTS,
  loading: false,
  addProduct: async () => SEED_PRODUCTS[0],
  editProduct: async () => {},
  removeProduct: async () => {},
  resetInventory: async () => {},
  refreshInventory: async () => {},
});

const INVENTORY_EVENT = "tap-inventory-updated";

function saveToLocalStorage(items: Product[]) {
  try {
    localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(INVENTORY_EVENT, { detail: items }));
  } catch {
    // ignore quota errors
  }
}

function readFromLocalStorage(): Product[] | null {
  try {
    const raw = localStorage.getItem(INVENTORY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Product[];
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // ignore parse errors
  }
  return null;
}

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [loading, setLoading] = useState(true);

  const refreshInventory = useCallback(async () => {
    await Promise.resolve();
    const cached = readFromLocalStorage();
    if (cached) {
      setProducts(cached);
    }

    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          products: Product[];
          writable?: boolean;
        };
        if (Array.isArray(data.products) && data.products.length > 0) {
          if (data.writable !== false || !cached) {
            setProducts(data.products);
            saveToLocalStorage(data.products);
          }
        }
      }
    } catch {
      // fall back cleanly to cached or seed products
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) {
        void refreshInventory();
      }
    });

    const onStorage = (e: StorageEvent) => {
      if (e.key === INVENTORY_STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as Product[];
          if (Array.isArray(parsed)) setProducts(parsed);
        } catch {
          // ignore
        }
      }
    };

    const onCustomSync = (e: Event) => {
      const detail = (e as CustomEvent<Product[]>).detail;
      if (Array.isArray(detail)) setProducts(detail);
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener(INVENTORY_EVENT, onCustomSync);
    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(INVENTORY_EVENT, onCustomSync);
    };
  }, [refreshInventory]);

  const addProduct = useCallback(
    async (input: ProductInput): Promise<Product> => {
      const optimistic: Product = {
        ...input,
        id: `tap-${Date.now().toString(36)}`,
        updatedAt: new Date().toISOString(),
      };

      try {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        if (res.ok) {
          const data = (await res.json()) as {
            product: Product;
            products: Product[];
            writable?: boolean;
          };
          if (data.writable !== false && Array.isArray(data.products)) {
            setProducts(data.products);
            saveToLocalStorage(data.products);
            return data.product;
          }
          const next = [data.product || optimistic, ...products];
          setProducts(next);
          saveToLocalStorage(next);
          return data.product || optimistic;
        }
      } catch {
        // offline / client fallback
      }

      const next = [optimistic, ...products];
      setProducts(next);
      saveToLocalStorage(next);
      return optimistic;
    },
    [products]
  );

  const editProduct = useCallback(
    async (id: string, patch: Partial<ProductInput>) => {
      const nextLocal = products.map((item) =>
        item.id === id
          ? { ...item, ...patch, updatedAt: new Date().toISOString() }
          : item
      );
      setProducts(nextLocal);
      saveToLocalStorage(nextLocal);

      try {
        const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch),
        });
        if (res.ok) {
          const data = (await res.json()) as {
            products: Product[];
            writable?: boolean;
          };
          if (data.writable !== false && Array.isArray(data.products)) {
            setProducts(data.products);
            saveToLocalStorage(data.products);
          }
        }
      } catch {
        // keep optimistic local state
      }
    },
    [products]
  );

  const removeProduct = useCallback(
    async (id: string) => {
      const nextLocal = products.filter((item) => item.id !== id);
      setProducts(nextLocal);
      saveToLocalStorage(nextLocal);

      try {
        const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
          method: "DELETE",
        });
        if (res.ok) {
          const data = (await res.json()) as {
            products: Product[];
            writable?: boolean;
          };
          if (data.writable !== false && Array.isArray(data.products)) {
            setProducts(data.products);
            saveToLocalStorage(data.products);
          }
        }
      } catch {
        // keep optimistic local state
      }
    },
    [products]
  );

  const resetInventory = useCallback(async () => {
    setProducts(SEED_PRODUCTS);
    saveToLocalStorage(SEED_PRODUCTS);

    try {
      const res = await fetch("/api/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      if (res.ok) {
        const data = (await res.json()) as { products: Product[] };
        if (Array.isArray(data.products)) {
          setProducts(data.products);
          saveToLocalStorage(data.products);
        }
      }
    } catch {
      // keep local reset
    }
  }, []);

  return (
    <InventoryContext.Provider
      value={{
        products,
        loading,
        addProduct,
        editProduct,
        removeProduct,
        resetInventory,
        refreshInventory,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  return useContext(InventoryContext);
}
