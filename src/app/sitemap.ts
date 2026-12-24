import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/blogs"].map((path) => ({ url: `https://kushalkrishnappa.com${path}` }));
}
