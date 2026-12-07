
import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";
import type { Product } from "@/lib/types";
import { getProductImage } from "@/lib/product-image";
import Price from "./Price";

export default function FeaturedHeroCard({
  product,
}: {
  product: Product;
}) {
  const imageUrl = getProductImage(product);

  return (
    <article className="group relative col-span-2 row-span-2 min-h-140 overflow-hidden rounded-[28px] bg-zinc-900 shadow-xl">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          sizes="100vw"
          unoptimized
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-10 text-white">
        <h3 className="text-4xl font-bold">{product.name}</h3>

        <Price usd={product.price} className="text-3xl font-bold" />

        <Link
          href={`/products/${product._id}`}
          className="mt-2 flex w-fit items-center gap-3 rounded-xl bg-[#7C3BED] px-6 py-3 font-semibold text-white transition-colors hover:bg-violet-600"
        >
          Shop Now
          <HiArrowRight aria-hidden="true" className="h-5 w-5" />
        </Link>
      </div>
    </article>
  );
}
