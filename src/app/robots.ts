import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        "/school/dashboard/",
        "/school/admit-cards/",
        "/api/",
        "/live-exam/",
      ],
    },
    sitemap: "https://viaet.visionitinstitute.in/sitemap.xml",
  };
}
