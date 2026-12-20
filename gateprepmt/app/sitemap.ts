import type { MetadataRoute } from "next";
import { getPaperCatalog } from "@/lib/data";
import { getMockCatalog } from "@/lib/mocks";
import { getSiteUrl } from "@/lib/site-url";
import { STUDY_TRAILS } from "@/lib/study-trails";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const patchDate = process.env.NEXT_PUBLIC_LAST_PATCH_DATE;
  const now = patchDate ? new Date(patchDate) : new Date("2026-12-20T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/papers`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/questions`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/mock-tests`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/study`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/study/formulas`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/study/concepts`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/study/flashcards`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/study/trends`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/study/reference`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/cohort`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
    },
  ];

  const trailRoutes: MetadataRoute.Sitemap = STUDY_TRAILS.map((trail) => ({
    url: `${siteUrl}/study/trail/${trail.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const paperRoutes: MetadataRoute.Sitemap = getPaperCatalog().flatMap((paper) => {
    const entries: MetadataRoute.Sitemap = [
      {
        url: `${siteUrl}/papers/${paper.year}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
      },
    ];
    if (
      paper.availabilityStatus === "available" ||
      paper.availabilityStatus === "sample"
    ) {
      entries.push({
        url: `${siteUrl}/papers/${paper.year}/instructions`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
    return entries;
  });

  const mockRoutes: MetadataRoute.Sitemap = getMockCatalog().map((mock) => ({
    url: `${siteUrl}/mock-tests/${mock.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [...staticRoutes, ...trailRoutes, ...paperRoutes, ...mockRoutes];
}
