import { NextResponse } from "next/server";
import { deleteProduct, updateProduct } from "@/lib/inventory-server";
import { ProductInput } from "@/types/product";

export const dynamic = "force-dynamic";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as Partial<ProductInput>;

    const patch: Partial<ProductInput> = {
      ...body,
      ...(body.priceLkr !== undefined
        ? { priceLkr: Math.max(1000, Math.round(Number(body.priceLkr))) }
        : {}),
      ...(body.discountedPriceLkr !== undefined
        ? {
            discountedPriceLkr:
              body.discountedPriceLkr && Number(body.discountedPriceLkr) > 0
                ? Math.round(Number(body.discountedPriceLkr))
                : null,
          }
        : {}),
      ...(body.batteryHealth !== undefined
        ? {
            batteryHealth: Math.min(
              100,
              Math.max(1, Number(body.batteryHealth))
            ),
          }
        : {}),
    };

    const { product, products, writable } = await updateProduct(id, patch);
    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    return NextResponse.json({ product, products, writable });
  } catch {
    return NextResponse.json(
      { error: "Failed to update product." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { deleted, products, writable } = await deleteProduct(id);
  if (!deleted) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
  return NextResponse.json({ deletedId: id, products, writable });
}
