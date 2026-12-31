import { SITE } from "@/lib/schema";

/** BreadcrumbList data for search engines (nothing visible). trail: [["Blog", "/blog"], …], without Home. */
export default function Breadcrumbs({ trail }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", ""], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: SITE + path,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
