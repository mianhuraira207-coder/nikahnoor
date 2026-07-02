import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: ["/", "/country/*", "/browse", "/pricing", "/register"], disallow: ["/admin/", "/api/", "/payment"] },
      { userAgent: "Googlebot", allow: ["/", "/country/*", "/browse"] },
    ],
    sitemap: "https://nikahnoor.vercel.app/sitemap.xml",
    host: "https://nikahnoor.vercel.app",
  };
}
