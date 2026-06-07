import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://instagram-algorithms.app";
  const now = new Date();
  const routes = ["", "/algorithms", "/tips", "/search", "/favorites", "/dashboard", "/settings", "/about", "/contact", "/privacy"];
  const algos = ["reels", "posts", "stories", "explore", "hashtags"];
  return [
    ...routes.map((r) => ({ url: base + r, lastModified: now })),
    ...algos.map((a) => ({ url: base + "/algorithms/" + a, lastModified: now })),
  ];
}
