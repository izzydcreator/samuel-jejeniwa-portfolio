import type { MetadataRoute } from "next";\n\nexport const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://samuel-jejeniwa-portfolio.vercel.app/sitemap.xml" };
}
