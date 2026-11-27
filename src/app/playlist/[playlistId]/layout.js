import { SITE_URL, SITE_NAME } from "@/utils/siteConfig";

const siteUrl = SITE_URL;

async function getPlaylistData(id) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_SAAVN_API}/api/playlists?id=${id}&limit=50`,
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
  const playlistId = resolvedParams?.playlistId;
  const playlistData = await getPlaylistData(playlistId);

  if (!playlistData?.id || !playlistData?.name) {
    return {
      title: "Playlist",
      description: `Listen to this playlist on ${SITE_NAME}.`,
      robots: { index: false, follow: true },
    };
  }

  const playlistName = playlistData?.name || "Playlist";
  const songCount = playlistData?.songCount || 0;
  const description = playlistData?.description || "";

  return {
    title: `${playlistName} - Playlist`,
    description: `Listen to ${playlistName} playlist on ${SITE_NAME}. ${songCount} songs.${description ? ` ${description}` : ""}`,
    keywords: [
      playlistName,
      `${playlistName} playlist`,
      `${playlistName} songs`,
      "music playlist",
      "stream playlist online",
    ],
    openGraph: {
      title: `${playlistName} Playlist | ${SITE_NAME}`,
      description: `Listen to ${playlistName} playlist. ${songCount} songs on ${SITE_NAME}.`,
      url: `${siteUrl}/playlist/${playlistId}`,
      siteName: SITE_NAME,
      type: "music.playlist",
      images: playlistData?.image?.[2]?.url
        ? [
            {
              url: playlistData.image[2].url,
              width: 500,
              height: 500,
              alt: playlistName,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${playlistName} Playlist | ${SITE_NAME}`,
      description: `Listen to ${playlistName} playlist. ${songCount} songs on ${SITE_NAME}.`,
      images: playlistData?.image?.[2]?.url ? [playlistData.image[2].url] : [],
    },
    alternates: {
      canonical: `${siteUrl}/playlist/${playlistId}`,
    },
  };
}

export default function PlaylistLayout({ children }) {
  return <>{children}</>;
}
