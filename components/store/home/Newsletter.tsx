
import NewsletterForm from "./NewsletterForm";

export default function Newsletter() {
  return (
    <section
      aria-labelledby="newsletter-title"
      className="bg-[#f9f9f9] px-28 py-28 dark:bg-[#121214] max-2xl:px-8"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <h2
          id="newsletter-title"
          className="text-5xl font-bold text-black dark:text-white"
        >
          Stay in the Loop
        </h2>

        <p className="text-xl text-[#71717a] dark:text-[#a1a1aa]">
          Subscribe to our newsletter for exclusive offers, new arrivals, and
          style inspiration.
        </p>

        <NewsletterForm className="mt-6 w-full max-w-lg" />
      </div>
    </section>
  );
}
