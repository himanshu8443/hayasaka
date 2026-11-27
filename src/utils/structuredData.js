import { SITE_NAME, SITE_URL } from "./siteConfig";
import { decodeEntities } from "./catalogLinks";

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function formatIsoDuration(seconds) {
  const total = Number(seconds);
  if (!Number.isFinite(total) || total <= 0) return undefined;
  const rounded = Math.round(total);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const secs = rounded % 60;
  return `PT${hours > 0 ? `${hours}H` : ""}${minutes}M${secs}S`;
}

export function buildBreadcrumbJsonLd(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: decodeEntities(entry.name),
      item: entry.url,
    })),
  };
}

function getImageUrl(item) {
  return (
    item?.image?.[2]?.url ||
    item?.image?.[1]?.url ||
    item?.image?.[0]?.url ||
    undefined
  );
}

function mapArtists(artistsList) {
  if (!Array.isArray(artistsList)) return [];
  return artistsList
    .filter((artist) => artist?.name)
    .map((artist) => ({
      "@type": "MusicGroup",
      name: decodeEntities(artist.name),
      ...(artist.id
        ? { url: `${SITE_URL}/artist/${encodeURIComponent(String(artist.id))}` }
        : {}),
    }));
}

function buildTrackEntities(songs, maxCount) {
  if (!Array.isArray(songs)) return [];
  return songs
    .filter((song) => song?.name || song?.title)
    .slice(0, maxCount)
    .map((song) => {
      const duration = formatIsoDuration(song?.duration);
      const byArtist = mapArtists(
        Array.isArray(song?.artists?.primary)
          ? song.artists.primary
          : Array.isArray(song?.artists)
          ? song.artists
          : [],
      );
      return {
        "@type": "MusicRecording",
        name: decodeEntities(song.name || song.title),
        ...(duration ? { duration } : {}),
        ...(byArtist.length > 0 ? { byArtist } : {}),
      };
    });
}

export function buildAlbumJsonLd(albumData, albumId) {
  if (!albumData?.id || !albumData?.name) return null;

  const albumName = decodeEntities(albumData.name);
  const url = `${SITE_URL}/album/${encodeURIComponent(String(albumId || albumData.id))}`;
  const image = getImageUrl(albumData);
  const byArtist = Array.isArray(albumData?.artists?.primary)
    ? mapArtists(albumData.artists.primary)
    : albumData?.primaryArtists
    ? String(albumData.primaryArtists)
        .split(",")
        .map((name) => name.trim())
        .filter(Boolean)
        .map((name) => ({ "@type": "MusicGroup", name: decodeEntities(name) }))
    : [];
  const tracks = buildTrackEntities(albumData?.songs, 50);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MusicAlbum",
        "@id": `${url}#album`,
        name: albumName,
        url,
        ...(image ? { image } : {}),
        ...(albumData?.year ? { datePublished: String(albumData.year) } : {}),
        ...(albumData?.songCount || tracks.length
          ? { numTracks: Number(albumData.songCount || tracks.length) }
          : {}),
        ...(byArtist.length > 0 ? { byArtist } : {}),
        ...(tracks.length > 0
          ? {
              track: {
                "@type": "ItemList",
                numberOfItems: tracks.length,
                itemListElement: tracks.map((track, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  item: track,
                })),
              },
            }
          : {}),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", url: SITE_URL },
        { name: albumName, url },
      ]),
    ],
  };
}

export function buildPlaylistJsonLd(playlistData, playlistId) {
  if (!playlistData?.id || !playlistData?.name) return null;

  const playlistName = decodeEntities(playlistData.name);
  const url = `${SITE_URL}/playlist/${encodeURIComponent(String(playlistId || playlistData.id))}`;
  const image = getImageUrl(playlistData);
  const tracks = buildTrackEntities(playlistData?.songs, 50);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MusicPlaylist",
        "@id": `${url}#playlist`,
        name: playlistName,
        ...(playlistData?.description
          ? { description: decodeEntities(playlistData.description) }
          : {}),
        url,
        ...(image ? { image } : {}),
        ...(playlistData?.songCount || tracks.length
          ? { numTracks: Number(playlistData.songCount || tracks.length) }
          : {}),
        ...(tracks.length > 0 ? { track: tracks } : {}),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", url: SITE_URL },
        { name: playlistName, url },
      ]),
    ],
  };
}

export function buildArtistJsonLd(artistData, artistId, songs, albums) {
  if (!artistData?.id || !artistData?.name) return null;

  const artistName = decodeEntities(artistData.name);
  const url = `${SITE_URL}/artist/${encodeURIComponent(String(artistId || artistData.id))}`;
  const image = getImageUrl(artistData);

  const songList = Array.isArray(songs?.songs)
    ? songs.songs
    : Array.isArray(songs)
    ? songs
    : [];
  const albumList = Array.isArray(albums?.albums)
    ? albums.albums
    : Array.isArray(albums)
    ? albums
    : [];

  const tracks = buildTrackEntities(songList, 15);
  const artistAlbums = albumList
    .filter((album) => album?.id && (album?.name || album?.title))
    .slice(0, 10)
    .map((album) => ({
      "@type": "MusicAlbum",
      name: decodeEntities(album.name || album.title),
      url: `${SITE_URL}/album/${encodeURIComponent(String(album.id))}`,
    }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MusicGroup",
        "@id": `${url}#artist`,
        name: artistName,
        url,
        ...(image ? { image } : {}),
        ...(tracks.length > 0 ? { track: tracks } : {}),
        ...(artistAlbums.length > 0 ? { album: artistAlbums } : {}),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", url: SITE_URL },
        { name: artistName, url },
      ]),
    ],
  };
}

export function buildAboutJsonLd(faqs) {
  const url = `${SITE_URL}/about`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: `About ${SITE_NAME}`,
        description: `Learn about ${SITE_NAME}, an open-source Next.js music streaming web app hosted officially at ${SITE_URL}.`,
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      buildBreadcrumbJsonLd([
        { name: "Home", url: SITE_URL },
        { name: "About", url },
      ]),
    ],
  };
}
