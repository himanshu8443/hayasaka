import { SITE_URL, SITE_NAME } from "@/utils/siteConfig";

const siteUrl = SITE_URL;

async function getAlbumData(id) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SAAVN_API}/api/albums?id=${id}`,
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
  const albumId = resolvedParams?.albumId;
  const albumData = await getAlbumData(albumId);

  if (!albumData?.id || !albumData?.name) {
    return {
      title: "Album",
      description: `Listen to this album on ${SITE_NAME}.`,
      robots: { index: false, follow: true },
    };
  }

  const albumName = albumData?.name || "Album";
  const artistNames = Array.isArray(albumData?.artists?.primary)
    ? albumData.artists.primary.map((a) => a?.name).join(", ")
    : albumData?.primaryArtists || "";
  const songCount = albumData?.songCount || 0;
  const year = albumData?.year || "";

  return {
    title: artistNames ? `${albumName} - ${artistNames}` : albumName,
    description: `Listen to ${albumName}${artistNames ? ` by ${artistNames}` : ""} on ${SITE_NAME}. ${songCount} tracks.${year ? ` Released in ${year}.` : ""}`,
    keywords: [
      albumName,
      artistNames,
      `${albumName} album`,
      `${albumName} songs`,
      artistNames ? `${artistNames} songs` : "",
      "music album",
      "stream music online",
    ].filter(Boolean),
    openGraph: {
      title: `${albumName}${artistNames ? ` by ${artistNames}` : ""} | ${SITE_NAME}`,
      description: `Listen to ${albumName}${artistNames ? ` by ${artistNames}` : ""}. ${songCount} songs on ${SITE_NAME}.`,
      url: `${siteUrl}/album/${albumId}`,
      siteName: SITE_NAME,
      type: "music.album",
      images: albumData?.image?.[2]?.url
        ? [
            {
              url: albumData.image[2].url,
              width: 500,
              height: 500,
              alt: albumName,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${albumName}${artistNames ? ` by ${artistNames}` : ""} | ${SITE_NAME}`,
      description: `Listen to ${albumName}${artistNames ? ` by ${artistNames}` : ""}. ${songCount} songs on ${SITE_NAME}.`,
      images: albumData?.image?.[2]?.url ? [albumData.image[2].url] : [],
    },
    alternates: {
      canonical: `${siteUrl}/album/${albumId}`,
    },
  };
}

export default function AlbumLayout({ children }) {
  return <>{children}</>;
}
