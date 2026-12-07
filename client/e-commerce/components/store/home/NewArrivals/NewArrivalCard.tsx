import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { getProductImage } from "@/lib/product-image";
import Price from "../FeaturedProducts/Price";

export default function NewArrivalCard({ product }: { product: Product }) {
  const imageUrl = getProductImage(product);

  return (
    <Link
      href={`/products/${product._id}`}
      className="group w-90 flex-1 snap-start flex flex-col gap-4"
    >
      <div className="relative aspect-3/4 overflow-hidden rounded-[20px] bg-zinc-900">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            sizes="360px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-500">No image</div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-violet-500 px-3 py-1 text-xs font-semibold text-white">
          New
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-lg text-black dark:text-white">{product.name}</h3>
        <Price usd={product.price} className="text-xl font-bold text-black dark:text-white" />
      </div>
    </Link>
  );
}