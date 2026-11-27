import { SITE_URL, SITE_NAME } from "@/utils/siteConfig";

const siteUrl = SITE_URL;

async function getArtistData(id) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SAAVN_API}/api/artists?id=${id}`,
      { next: { revalidate: 86400 } },
    );
    const data = await response.json();
    return data?.data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const artistId = resolvedParams?.artistId;
  const artistData = await getArtistData(artistId);

  if (!artistData?.id || !artistData?.name) {
    return {
      title: "Artist",
      description: `Listen to this artist on ${SITE_NAME}.`,
      robots: { index: false, follow: true },
    };
  }

  const artistName = artistData?.name || "Artist";
  const fanCount = artistData?.fanCount
    ? `${(artistData.fanCount / 1000000).toFixed(1)}M listeners`
    : "";

  return {
    title: `${artistName} - Songs & Albums`,
    description: `Listen to ${artistName} songs online on ${SITE_NAME}.${fanCount ? ` ${fanCount}.` : ""} Stream ${artistName} top hits, albums, and curated playlists.`,
    keywords: [
      artistName,
      `${artistName} songs`,
      `${artistName} albums`,
      `${artistName} hits`,
      `best of ${artistName}`,
      "music streaming",
    ],
    openGraph: {
      title: `${artistName} - Songs & Albums | ${SITE_NAME}`,
      description: `Listen to ${artistName} songs online on ${SITE_NAME}.${fanCount ? ` ${fanCount}.` : ""}`,
      url: `${siteUrl}/artist/${artistId}`,
      siteName: SITE_NAME,
      type: "profile",
      images: artistData?.image?.[2]?.url
        ? [
            {
              url: artistData.image[2].url,
              width: 500,
              height: 500,
              alt: artistName,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${artistName} - Songs & Albums | ${SITE_NAME}`,
      description: `Listen to ${artistName} songs online on ${SITE_NAME}.`,
      images: artistData?.image?.[2]?.url ? [artistData.image[2].url] : [],
    },
    alternates: {
      canonical: `${siteUrl}/artist/${artistId}`,
    },
  };
}

export default function ArtistLayout({ children }) {
  return <>{children}</>;
}
