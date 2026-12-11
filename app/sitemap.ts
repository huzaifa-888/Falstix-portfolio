import type { MetadataRoute } from "next";

const BASE = "https://www.falestix.site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/blog`, changeFrequency: "weekly", priority: 0.8 },
    {
      url: `${BASE}/blog/how-falestix-builds-websites-apps-and-ai-solutions`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
