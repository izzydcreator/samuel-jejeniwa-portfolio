import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://samuel-jejeniwa-portfolio.vercel.app", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
