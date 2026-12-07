
import { getProducts } from "@/lib/product";
import NewArrivalCard from "./NewArrivalCard";
import NewArrivalsCarousel from "./NewArrivalsCarousel";
import { Product } from "@/lib/types";

export default async function NewArrivals() {
  const { products } = await getProducts({
    newArrival: true,
    limit: 10,
  });

  if (products.length === 0) return null;

  const heading = (
    <div className="flex flex-col gap-3">
      <span className="flex w-fit items-center gap-2 rounded-full border border-violet-200 bg-violet-100 px-4 py-2 text-sm font-medium text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[#7C3BED]"
        />
        Just Dropped
      </span>

      <h2
        id="new-arrivals-title"
        className="text-5xl font-bold text-black dark:text-white"
      >
        New{" "}
        <span className="bg-linear-to-r from-[#7C3BED] to-[#EC4899] bg-clip-text text-transparent">
          Arrivals
        </span>
      </h2>

      <p className="text-xl text-[#71717a] dark:text-[#a1a1aa]">
        The latest additions to our collection
      </p>
    </div>
  );

  return (
    <section
      aria-labelledby="new-arrivals-title"
      className="flex flex-col gap-12 bg-white px-28 py-24 dark:bg-[#121214] max-2xl:px-8"
    >
      <NewArrivalsCarousel heading={heading}>
        {products.map((product:Product) => (
          <NewArrivalCard key={product._id} product={product} />
        ))}
      </NewArrivalsCarousel>
    </section>
  );
}
