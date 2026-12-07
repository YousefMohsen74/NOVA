
import Link from "next/link";
import { LuSparkles } from "react-icons/lu";
import { HiArrowRight } from "react-icons/hi2";

export default function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative flex h-[calc(100vh-80px)] w-full items-center bg-[url(/assets/hero-fashion.jpg)] bg-top"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 z-30 bg-linear-to-r from-white via-white/75 via-25% to-transparent transition-all dark:from-black dark:via-black/75"
      />

      <div className="z-50 flex w-full flex-col justify-center gap-8 px-28 text-white max-2xl:px-8">
        <div className="flex w-fit items-center gap-2 rounded-full border border-[#7C3AED]/20 bg-[#7C3AED]/20 px-4 py-2 font-bold text-[#7C3AED] backdrop-blur-sm">
          <LuSparkles
            aria-hidden="true"
            className="h-5 w-5 text-[#7C3AED]"
          />
          <p>New Collection 2026</p>
        </div>

        <h1
          id="home-hero-title"
          className="max-w-[10ch] text-9xl font-bold leading-none tracking-light text-black dark:text-white max-md:text-7xl"
        >
          Define Your <span className="text-[#7C3AED]">Style</span>
        </h1>

        <p className="max-w-[40ch] text-2xl leading-9 text-[#71717a]">
          Discover curated fashion pieces that blend timeless elegance with
          modern sophistication.
        </p>

        <div className="flex flex-col gap-3 max-sm:gap-5">
          <Link
            href="/collections/women"
            className="group flex w-fit items-center justify-center gap-2 rounded-xl bg-[#7C3BED] px-6 py-6 text-lg font-medium hover:opacity-90"
          >
            <span className="transition-all group-hover:-translate-x-2">
              Shop Women&apos;s Collection
            </span>
            <HiArrowRight
              aria-hidden="true"
              className="h-5 w-5 text-white transition-all group-hover:translate-x-2"
            />
          </Link>

          <Link
            href="/collections/men"
            className="group flex w-fit items-center justify-center gap-2 rounded-xl bg-white px-6 py-6 text-lg font-medium text-black transition-all hover:bg-[#7C3AED] hover:text-white dark:border dark:border-[#313135] dark:bg-black dark:text-white dark:hover:border-none"
          >
            <span className="transition-all group-hover:-translate-x-2">
              Shop Men&apos;s Collection
            </span>
            <HiArrowRight
              aria-hidden="true"
              className="h-5 w-5 transition-all group-hover:translate-x-2"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
