import type { MetadataRoute } from "next";
import { SITE_URL, LOCALES } from "@/lib/constants";
import { PRODUCTS, DESTINATIONS } from "@/lib/data/products";
import { GUIDES } from "@/lib/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const urls: MetadataRoute.Sitemap = [];
  for (const locale of LOCALES) {
    urls.push(
      { url: `${SITE_URL}/${locale}`, lastModified: now, changeFrequency: "daily", priority: 1 },
      { url: `${SITE_URL}/${locale}/tours`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
      { url: `${SITE_URL}/${locale}/private-car`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/${locale}/airport-transfer`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
      { url: `${SITE_URL}/${locale}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/${locale}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
      { url: `${SITE_URL}/${locale}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    );
    for (const g of GUIDES) {
      urls.push({
        url: `${SITE_URL}/${locale}/guides/${g.slug}`,
        lastModified: new Date(g.publishedAt),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
    for (const p of PRODUCTS) {
      urls.push({
        url: `${SITE_URL}/${locale}/tours/${locale === "vi" ? p.slugVi : p.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
    for (const d of DESTINATIONS) {
      urls.push({
        url: `${SITE_URL}/${locale}/tours?destination=${d.id}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }
  return urls;
}
