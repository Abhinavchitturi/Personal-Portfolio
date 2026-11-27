import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const projects = await getProjects();
  return [
    ...["", "/projects", "/achievements", "/about"].map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const })),
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, changeFrequency: "monthly" as const })),
  ];
}
