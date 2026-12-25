import { client } from "@/sanity/client";
import { allVehicleSlugsQuery } from "@/sanity/queries";
import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const vehicles: { slug: string }[] = await client.fetch(allVehicleSlugsQuery);

  const vehicleUrls: MetadataRoute.Sitemap = vehicles
    .filter((v) => v.slug)
    .map((v) => ({
      url: `https://limoswe.se/fleet/${v.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [
    {
      url: "https://limoswe.se",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...vehicleUrls,
  ];
}
