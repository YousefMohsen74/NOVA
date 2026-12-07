
import type { Product } from "./types";

const ASSET_BASE = process.env.NEXT_PUBLIC_ASSETS_URL;

export function getProductImage(product: Product): string | null {
  const file = product.colors?.[0]?.images?.[0] ?? product.imageUrl;

  if (!file || !ASSET_BASE) {
    return null;
  }

  return `${ASSET_BASE.replace(/\/$/, "")}/public/img/products/${file}`;
}
