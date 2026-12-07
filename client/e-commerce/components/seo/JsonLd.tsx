
type JsonLdProps = {
  data: Record<string, unknown>;
};

/**
 * Outputs structured data in JSON-LD format.
 * Search engines can use this data to better understand the website.
 */
export default function JsonLd({ data }: JsonLdProps) {
  // Escape "<" to prevent a string value from accidentally closing
  // the script tag when data comes from an API or database.
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
