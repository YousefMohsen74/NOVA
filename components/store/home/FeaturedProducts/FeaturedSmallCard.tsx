
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { getProductImage } from "@/lib/product-image";
import Price from "./Price";

export default function FeaturedSmallCard({
  product,
}: {
  product: Product;
}) {
  const imageUrl = getProductImage(product);

  return (
    <article>
      <Link
        href={`/products/${product._id}`}
        className="group flex flex-col gap-4"
      >
        <div className="relative aspect-3/4 overflow-hidden rounded-[20px] bg-zinc-900">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              unoptimized
              sizes="(max-width: 768px) 50vw, 35vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-zinc-500">
              Image unavailable
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-lg text-black dark:text-white">
            {product.name}
          </h3>

          <Price
            usd={product.price}
            className="text-xl font-bold text-black dark:text-white"
          />

          {product.colors?.length > 0 && (
            <div className="flex items-center gap-2">
              {product.colors.map((color) => (
                <span
                  key={color.hex}
                  aria-label={`Available color: ${color.name}`}
                  className="h-5 w-5 rounded-full border border-black/10 dark:border-white/20"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
