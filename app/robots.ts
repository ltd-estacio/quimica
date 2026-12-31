import type { MetadataRoute } from "next"; import { SITE } from "@/lib/c/site";
export default function robots(): MetadataRoute.Robots { return { rules: [{ userAgent: "*", allow: "/", disallow: "/painel" }], sitemap: `${SITE.url}/sitemap.xml` }; }
