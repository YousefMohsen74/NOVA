
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HiArrowRight } from "react-icons/hi2";

export default function NewArrivalsCarousel({
  heading,
  children,
}: {
  heading: ReactNode;
  children: ReactNode;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateEdges = useCallback(() => {
    const element = scrollerRef.current;

    if (!element) return;

    const maxScrollLeft = element.scrollWidth - element.clientWidth;

    setCanPrev(element.scrollLeft > 4);
    setCanNext(maxScrollLeft > 4 && element.scrollLeft < maxScrollLeft - 4);
  }, []);

  const scrollByCards = useCallback(
    (direction: -1 | 1) => {
      const element = scrollerRef.current;

      if (!element) return;

      element.scrollBy({
        left: direction * element.clientWidth * 0.8,
        behavior: "smooth",
      });
    },
    [],
  );

  useEffect(() => {
    const element = scrollerRef.current;

    if (!element) return;

    updateEdges();

    const resizeObserver = new ResizeObserver(updateEdges);
    resizeObserver.observe(element);

    return () => {
      resizeObserver.disconnect();
    };
  }, [updateEdges]);

  const arrowClass =
    "flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-[#e4e4e7] bg-white text-black transition-colors hover:bg-[#7C3BED] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-black dark:border-[#313135] dark:bg-black dark:text-white dark:disabled:hover:bg-black dark:disabled:hover:text-white";

  return (
    <>
      <div className="flex items-end justify-between gap-6 max-lg:flex-col max-lg:items-start">
        {heading}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={!canPrev}
            aria-label="Scroll to previous arrivals"
            className={arrowClass}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={!canNext}
            aria-label="Scroll to next arrivals"
            className={arrowClass}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>

          <Link
            href="/products?newArrival=true"
            className="group ml-1 flex items-center gap-4 rounded-xl border border-[#e4e4e7] bg-white px-8 py-4 font-medium text-black transition-all hover:bg-[#7C3AED] hover:text-white dark:border-[#313135] dark:bg-black dark:text-white dark:hover:border-transparent"
          >
            <span className="transition-transform group-hover:-translate-x-1">
              View All
            </span>

            <HiArrowRight
              aria-hidden="true"
              className="h-5 w-5 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={updateEdges}
        className="flex w-full snap-x snap-mandatory gap-8 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}

        <Link
          href="/search?collection=new"
          className="group flex w-67.5 shrink-0 snap-start flex-col items-center justify-center gap-4 rounded-[20px] border border-dashed border-zinc-300 text-[#71717a] transition-colors hover:border-[#7C3BED] dark:border-zinc-700 dark:text-[#a1a1aa]"
        >
          <span
            aria-hidden="true"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 text-[#7C3BED] transition-transform group-hover:translate-x-1 dark:bg-violet-500/20"
          >
            <HiArrowRight className="h-6 w-6" />
          </span>

          <span>View all arrivals</span>
        </Link>
      </div>
    </>
  );
}
