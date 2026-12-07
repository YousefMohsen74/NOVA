
/**
 * The canonical base URL of the website.
 * Configure NEXT_PUBLIC_SITE_URL separately for development and production.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/**
 * Converts a relative path into an absolute URL.
 *
 * Examples:
 * siteUrl("/")              -> https://nova.com/
 * siteUrl("/products/shoes") -> https://nova.com/products/shoes
 *
 * Used for canonical URLs, Open Graph metadata, JSON-LD, and sitemap entries.
 */
export function siteUrl(path: string = ""): string {
  return new URL(path, SITE_URL).toString();
}
