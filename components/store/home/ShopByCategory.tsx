
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi2";

const categories = [
  {
    name: "Women",
    description: "Discover the latest trends",
    href: "/collections/women",
    image: "/assets/shopWomen.jfif",
  },
  {
    name: "Men",
    description: "Discover the latest trends",
    href: "/collections/men",
    image: "/assets/shopmen.jfif",
  },
];

export default function ShopByCategory() {
  return (
    <section
      aria-labelledby="shop-by-category-title"
      className="flex flex-col gap-12 px-28 py-24 max-2xl:px-8"
    >
      <div className="flex flex-col gap-3">
        <h2
          id="shop-by-category-title"
          className="font-sans text-5xl font-bold text-black dark:text-white"
        >
          Shop by Category
        </h2>

        <p className="text-xl text-[#71717a] dark:text-[#a1a1aa]">
          Explore our curated collections
        </p>
      </div>

      <div className="flex gap-8 max-lg:flex-col">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={category.href}
            aria-label={`Shop ${category.name}'s collection`}
            className="group relative z-10 flex h-150 w-1/2 items-end overflow-hidden rounded-3xl bg-cover bg-top p-16 text-white max-lg:w-full"
            style={{ backgroundImage: `url("${category.image}")` }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"
            />

            <div className="z-20 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h3 className="text-4xl font-bold text-white">
                  {category.name}
                </h3>

                <p className="text-lg text-white/80">
                  {category.description}
                </p>
              </div>

              <span className="flex items-center gap-2 text-xl font-semibold transition-all group-hover:opacity-90">
                Shop Now
                <HiArrowRight
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform group-hover:translate-x-2"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
