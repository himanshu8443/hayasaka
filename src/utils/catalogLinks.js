export function decodeEntities(text) {
  return String(text)
    .replace(/&amp;/g, "&")
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .trim();
}

export function extractCatalogLinks(data) {
  const seen = new Set();
  const playlists = [];
  const albums = [];
  const artists = [];

  const rawPlaylists = [
    ...(Array.isArray(data?.charts) ? data.charts : []),
    ...(Array.isArray(data?.playlists) ? data.playlists : []),
  ];

  for (const item of rawPlaylists) {
    if (!item?.id || (item.type && item.type !== "playlist")) continue;
    const href = `/playlist/${encodeURIComponent(String(item.id))}`;
    if (seen.has(href)) continue;
    seen.add(href);
    playlists.push({
      href,
      label: decodeEntities(item.title || item.name || "Playlist"),
    });
  }

  const rawAlbums = [
    ...(Array.isArray(data?.albums) ? data.albums : []),
    ...(Array.isArray(data?.trending?.albums) ? data.trending.albums : []),
  ];

  for (const item of rawAlbums) {
    if (!item?.id || item.type !== "album") continue;
    const href = `/album/${encodeURIComponent(String(item.id))}`;
    if (seen.has(href)) continue;
    seen.add(href);
    albums.push({
      href,
      label: decodeEntities(item.title || item.name || "Album"),
    });
  }

  const artistSources = [
    ...(Array.isArray(data?.trending?.songs) ? data.trending.songs : []),
    ...(Array.isArray(data?.trending?.albums) ? data.trending.albums : []),
    ...(Array.isArray(data?.albums) ? data.albums : []),
  ];

  for (const item of artistSources) {
    const primary = Array.isArray(item?.artists?.primary)
      ? item.artists.primary
      : [];
    for (const artist of primary) {
      if (artists.length >= 20) break;
      if (!artist?.id || !artist?.name || !/^\d+$/.test(String(artist.id))) {
        continue;
      }
      const href = `/artist/${encodeURIComponent(String(artist.id))}`;
      if (seen.has(href)) continue;
      seen.add(href);
      artists.push({
        href,
        label: decodeEntities(artist.name),
      });
    }
    if (artists.length >= 20) break;
  }

  return { playlists, albums, artists };
}

function slimCardItem(item) {
  if (!item || typeof item !== "object") return null;
  const rawArtists = Array.isArray(item?.artists?.primary)
    ? item.artists.primary
    : Array.isArray(item?.artists)
    ? item.artists
    : [];

  return {
    id: item.id,
    type: item.type,
    name: item.name,
    title: item.title,
    subtitle: item.subtitle,
    image: Array.isArray(item.image) ? item.image.slice(0, 3) : [],
    artists: {
      primary: rawArtists
        .filter((artist) => artist?.name)
        .map((artist) => ({
          ...(artist.id ? { id: artist.id } : {}),
          name: artist.name,
        })),
    },
  };
}

export function slimHomePageData(data) {
  if (!data || typeof data !== "object") return null;
  const slimList = (arr) =>
    Array.isArray(arr) ? arr.map(slimCardItem).filter(Boolean) : [];

  return {
    trending: {
      songs: slimList(data?.trending?.songs),
      albums: slimList(data?.trending?.albums),
    },
    charts: Array.isArray(data.charts)
      ? data.charts.slice(0, 10).map((chart) => ({
          id: chart?.id,
          title: chart?.title,
          name: chart?.name,
          language: chart?.language,
          image: Array.isArray(chart?.image) ? chart.image.slice(0, 3) : [],
        }))
      : [],
    albums: slimList(data?.albums),
    playlists: slimList(data?.playlists),
  };
}
