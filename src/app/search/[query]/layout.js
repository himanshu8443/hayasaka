import { SITE_URL, SITE_NAME } from "@/utils/siteConfig";

const siteUrl = SITE_URL;

function normalizeQuery(raw) {
  try {
    return decodeURIComponent(raw.replace(/\+/g, " "))
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  } catch {
    return raw.trim().toLowerCase();
  }
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const normalized = normalizeQuery(resolvedParams?.query || "");
  const display = normalized.replace(/\b\w/g, (c) => c.toUpperCase());
  const canonicalSlug = encodeURIComponent(normalized);
  const canonicalUrl = `${siteUrl}/search/${canonicalSlug}`;

  return {
    title: display ? `${display} - Search Results` : "Search",
    description: display
      ? `Explore ${display} songs, albums, artists, and playlists on ${SITE_NAME}.`
      : `Search songs, albums, artists, and playlists on ${SITE_NAME}.`,
    openGraph: {
      title: display
        ? `${display} - Search Results | ${SITE_NAME}`
        : `Search | ${SITE_NAME}`,
      description: `Explore ${display || "music"} on ${SITE_NAME}.`,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: display
        ? `${display} - Search Results | ${SITE_NAME}`
        : `Search | ${SITE_NAME}`,
      description: `Explore ${display || "music"} on ${SITE_NAME}.`,
    },
    alternates: {
      canonical: canonicalUrl,
    },
    robots: { index: false, follow: true },
  };
}

export default function SearchLayout({ children }) {
  return <>{children}</>;
}
