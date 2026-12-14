import { NextResponse } from "next/server";
import {
  createProduct,
  getAllProducts,
  resetProductsToSeed,
} from "@/lib/inventory-server";
import { ProductInput } from "@/types/product";

export const dynamic = "force-dynamic";

export async function GET() {
  const { products, writable } = await getAllProducts();
  return NextResponse.json(
    { products, writable },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ProductInput>;
    if (!body.modelName || !body.series || !body.priceLkr) {
      return NextResponse.json(
        { error: "Model name, series, and LKR price are required." },
        { status: 400 }
      );
    }

    const input: ProductInput = {
      modelName: String(body.modelName).trim(),
      series: body.series,
      condition: body.condition ?? "Pre-Owned",
      batteryHealth: Math.min(100, Math.max(1, Number(body.batteryHealth ?? 100))),
      storage: body.storage ?? "128GB",
      availableStorages: Array.isArray(body.availableStorages)
        ? body.availableStorages
        : undefined,
      colorName: String(body.colorName || "Natural Titanium").trim(),
      colorHex: String(body.colorHex || "#8E8B82").trim(),
      priceLkr: Math.max(1000, Math.round(Number(body.priceLkr))),
      discountedPriceLkr:
        body.discountedPriceLkr && Number(body.discountedPriceLkr) > 0
          ? Math.round(Number(body.discountedPriceLkr))
          : null,
      warranty: String(
        body.warranty ||
          "Phone-to-Phone 12 Day Warranty & 1 Year Software Warranty"
      ).trim(),
      boxAccessories: String(
        body.boxAccessories ||
          "Original Box, USB-C Cable, Magnetic Gift Box or Canvas Tote"
      ).trim(),
      stockStatus: body.stockStatus ?? "In Stock",
      imageUrl: String(
        body.imageUrl || "/images/products/iphone-16-pro-max-desert.jpg"
      ).trim(),
      featured: Boolean(body.featured),
      highlights: Array.isArray(body.highlights) ? body.highlights : undefined,
    };

    const { product, products, writable } = await createProduct(input);
    return NextResponse.json({ product, products, writable }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid product payload." },
      { status: 400 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as { action?: string };
    if (body.action === "reset") {
      const { products, writable } = await resetProductsToSeed();
      return NextResponse.json({ products, writable });
    }
    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
