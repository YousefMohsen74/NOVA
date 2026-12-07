
import { FiTruck, FiRotateCcw, FiShield } from "react-icons/fi";

const FEATURES = [
  {
    icon: FiTruck,
    title: "Free Shipping",
    text: "Free shipping on all orders over $100. Fast and reliable delivery.",
  },
  {
    icon: FiRotateCcw,
    title: "Easy Returns",
    text: "30-day hassle-free return policy. No questions asked.",
  },
  {
    icon: FiShield,
    title: "Secure Payment",
    text: "Your payment information is always safe and encrypted.",
  },
];

export default function Features() {
  return (
    <section
      aria-labelledby="store-benefits-title"
      className="bg-white px-28 py-24 dark:bg-black max-2xl:px-8"
    >
      <h2 id="store-benefits-title" className="sr-only">
        Shopping Benefits
      </h2>

      <div className="grid grid-cols-3 gap-10 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <article
            key={title}
            className="flex flex-col items-center gap-4 rounded-[28px] border border-[#e4e4e7] px-10 py-12 text-center dark:border-[#313135]"
          >
            <span
              aria-hidden="true"
              className="flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-100 text-[#7C3BED] dark:bg-violet-500/20"
            >
              <Icon className="h-8 w-8" />
            </span>

            <h3 className="text-2xl font-bold text-black dark:text-white">
              {title}
            </h3>

            <p className="text-lg text-[#71717a] dark:text-[#a1a1aa]">
              {text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
