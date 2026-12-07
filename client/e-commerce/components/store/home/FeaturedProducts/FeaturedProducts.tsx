
import Link from "next/link";
import { Crown } from "lucide-react";
import { HiArrowRight } from "react-icons/hi2";
import { getProducts } from "@/lib/product";
import type { Product } from "@/lib/types";
import FeaturedHeroCard from "./FeaturedHeroCard";
import FeaturedSmallCard from "./FeaturedSmallCard";

export default async function FeaturedProducts() {
  const { products } = await getProducts({ featured: true, limit: 5 });
  const [hero, ...rest] = products as Product[];

  return (
    <section
      aria-labelledby="featured-products-title"
      className="flex flex-col gap-12 bg-linear-to-b from-[#f4f4f5]/50 via-[#f4f4f5]/30 to-white px-28 py-24 dark:from-[#27272a]/50 dark:via-[#27272a]/30 dark:to-black max-2xl:px-8"
    >
      <div className="flex items-end justify-between gap-6 max-md:flex-col max-md:items-start">
        <div className="flex flex-col gap-3">
          <span className="flex w-fit items-center gap-2 rounded-full border border-violet-200 bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/20 dark:text-violet-300">
            <Crown size={16} aria-hidden="true" />
            Curated Selection
          </span>

          <h2
            id="featured-products-title"
            className="text-5xl font-bold text-black dark:text-white"
          >
            Featured{" "}
            <span className="bg-linear-to-r from-[#7C3BED] to-[#EC4899] bg-clip-text text-transparent">
              Products
            </span>
          </h2>

          <p className="text-xl text-[#71717a] dark:text-[#a1a1aa]">
            Handpicked favorites from our collection
          </p>
        </div>

        <Link
          href="/search?collection=featured"
          className="group flex items-center gap-5 rounded-xl border border-[#e4e4e7] bg-white px-8 py-3 text-lg font-medium text-black transition-all hover:bg-[#7C3AED] hover:text-white dark:border-[#313135] dark:bg-black dark:text-white dark:hover:border-transparent"
        >
          <span className="transition-transform group-hover:-translate-x-2">
            View All
          </span>
          <HiArrowRight
            aria-hidden="true"
            className="h-5 w-5 transition-transform group-hover:translate-x-2"
          />
        </Link>
      </div>

      {!hero ? (
        <p className="px-4 py-16 text-center text-black/50 dark:text-white/50">
          No products found.
        </p>
      ) : (
        <div className="flex flex-col gap-10">
          <FeaturedHeroCard product={hero} />

          <div className="grid grid-cols-2 gap-8">
            {rest.map((product) => (
              <FeaturedSmallCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
