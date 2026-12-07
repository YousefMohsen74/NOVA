
import type { Metadata } from "next";

import FeaturedProducts from "@/components/store/home/FeaturedProducts/FeaturedProducts";
import Features from "@/components/store/home/Features";
import HomeHero from "@/components/store/home/HomeHero";
import NewArrivals from "@/components/store/home/NewArrivals/NewArrivals";
import Newsletter from "@/components/store/home/Newsletter";
import ShopByCategory from "@/components/store/home/ShopByCategory";

import JsonLd from "@/components/seo/JsonLd";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "NOVA | Define Your Style",
  description:
    "Discover curated fashion pieces that blend timeless elegance with modern sophistication.",
  alternates: {
    canonical: siteUrl("/"),
  },
  openGraph: {
    title: "NOVA | Define Your Style",
    description:
      "Discover curated fashion pieces that blend timeless elegance with modern sophistication.",
    url: siteUrl("/"),
    siteName: "NOVA",
    type: "website",
    images: [
      {
        url: siteUrl("/assets/hero-fashion.jpg"),
        alt: "NOVA fashion collection",
      },
    ],
  },
};

export default function Home() {
  const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NOVA",
  url: siteUrl("/"),
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NOVA",
  url: siteUrl("/"),
  logo: siteUrl("/assets/logo.png"),
};

  return (
    <div className="w-full bg-white pt-20 dark:bg-black">
      <JsonLd data={websiteSchema} />
      <JsonLd data={organizationSchema} />

      <HomeHero />
      <ShopByCategory />
      <FeaturedProducts />

      <div className="h-px bg-linear-to-r from-transparent via-[#7c3bed]/40 to-transparent dark:via-[#925cf0]/40" />

      <NewArrivals />
      <Features />
      <Newsletter />
    </div>
  );
}
