import { SITE_URL } from "@/utils/siteConfig";
import { homePageData } from "@/services/dataAPI";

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
      url: `${SITE_URL}/dmca`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  const seen = new Set(entries.map((entry) => entry.url));

  const addEntry = (url, changeFrequency, priority) => {
    if (seen.has(url)) return;
    seen.add(url);
    entries.push({
      url,
      lastModified: now,
      changeFrequency,
      priority,
    });
  };

  try {
    const data = await homePageData(["english", "hindi", "punjabi"]);
    const playlists = [
      ...(Array.isArray(data?.charts) ? data.charts : []),
      ...(Array.isArray(data?.playlists) ? data.playlists : []),
    ];
    for (const item of playlists) {
      if (item?.id) {
        addEntry(
          `${SITE_URL}/playlist/${encodeURIComponent(String(item.id))}`,
          "daily",
          0.8,
        );
      }
    }

    const albums = [
      ...(Array.isArray(data?.albums) ? data.albums : []),
      ...(Array.isArray(data?.trending?.albums) ? data.trending.albums : []),
    ];
    for (const item of albums) {
      if (item?.id) {
        addEntry(
          `${SITE_URL}/album/${encodeURIComponent(String(item.id))}`,
          "weekly",
          0.7,
        );
      }
    }
  } catch (error) {
    console.log("sitemap generation warning:", error);
  }

  return entries;
}
