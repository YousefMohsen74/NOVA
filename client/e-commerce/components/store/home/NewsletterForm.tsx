
"use client";

import { useState, type FormEvent } from "react";
import { subscribeAction } from "@/actions/newsletter-actions";

type FormStatus = "idle" | "loading" | "done" | "error";

export default function NewsletterForm({
  className = "",
}: {
  className?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "loading") return;

    setStatus("loading");
    setMessage("");

    try {
      const result = await subscribeAction(email);

      if (result.success) {
        setStatus("done");
        setMessage("Thanks for subscribing!");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(result.error);
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className="flex gap-3 max-sm:flex-col">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>

        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          disabled={status === "loading"}
          className="h-14 min-w-0 flex-1 rounded-xl border border-[#e4e4e7] bg-white px-5 text-black outline-none focus:border-[#7C3BED] disabled:opacity-60 dark:border-[#313135] dark:bg-black dark:text-white"
        />

        <button
          type="submit"
          disabled={status === "loading"}
          className="h-14 cursor-pointer rounded-xl bg-[#7C3BED] px-8 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Subscribing..." : "Subscribe"}
        </button>
      </form>

      {message && (
        <p
          role={status === "error" ? "alert" : "status"}
          aria-live={status === "error" ? "assertive" : "polite"}
          className={`mt-3 text-sm ${
            status === "error" ? "text-red-500" : "text-green-600"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
