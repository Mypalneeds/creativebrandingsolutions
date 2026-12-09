import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ["/", 1], ["/services/", 0.9], ["/work/", 0.9], ["/about/", 0.7], ["/contact/", 0.8], ["/blog/", 0.6], ["/privacy/", 0.2], ["/terms/", 0.2],
  ].map(([p, priority]) => ({ url: abs(p as string), lastModified: now, priority: priority as number }));
}
