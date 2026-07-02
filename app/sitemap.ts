import { countries } from "@/lib/countries";
import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nikahnoor.vercel.app";
  const staticRoutes = [
    { url: baseUrl, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/browse/`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/pricing/`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/register/`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/payment/`, lastModified: new Date(), priority: 0.7 },
  ];
  const countryRoutes = countries.map(c => ({
    url: `${baseUrl}/country/${c.slug}/`,
    lastModified: new Date(),
    priority: 0.8,
  }));
  return [...staticRoutes, ...countryRoutes];
}
