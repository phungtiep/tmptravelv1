import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Private booking/account/admin pages must not be indexed.
        disallow: ["/api/", "/admin/", "/*/booking/", "/*/account/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
