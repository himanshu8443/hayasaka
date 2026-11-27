import { SITE_URL } from "@/utils/siteConfig";
import { homePageData } from "@/services/dataAPI";
import { extractCatalogLinks } from "@/utils/catalogLinks";

export const revalidate = 3600;

export default async function sitemap() {
  const now = new Date();

  const entries = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/dmca`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  try {
    const data = await homePageData(["english", "hindi", "punjabi"]);
    const { playlists, albums, artists } = extractCatalogLinks(data);

    for (const item of playlists) {
      entries.push({
        url: `${SITE_URL}${item.href}`,
        lastModified: now,
        changeFrequency: "daily",
        priority: 0.8,
      });
    }

    for (const item of albums) {
      entries.push({
        url: `${SITE_URL}${item.href}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }

    for (const item of artists) {
      entries.push({
        url: `${SITE_URL}${item.href}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  } catch (error) {
    console.log("sitemap generation warning:", error);
  }

  return entries;
}
