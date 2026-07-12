import type { MetadataRoute } from "next";

const siteUrl = "https://www.zentenvending.com";
const indexingEnabled =
  process.env.VERCEL_ENV === "production" &&
  process.env.SITE_INDEXING_ENABLED === "true";

export default function robots(): MetadataRoute.Robots {
  if (!indexingEnabled) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
