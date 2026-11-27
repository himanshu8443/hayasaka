function decodeEntities(text) {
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

  return { playlists, albums };
}
