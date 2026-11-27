import {
  getArtistAlbums,
  getArtistData,
  getArtistSongs,
} from "@/services/dataAPI";
import ArtistClient from "./ArtistClient";

export const revalidate = 86400;

export default async function ArtistPage({ params }) {
  const resolvedParams = await params;
  const artistId = resolvedParams?.artistId;

  const [details, songs, albums] = artistId
    ? await Promise.all([
        getArtistData(artistId),
        getArtistSongs(artistId, 1),
        getArtistAlbums(artistId, 1),
      ])
    : [null, null, null];

  return (
    <ArtistClient
      artistId={artistId}
      initialArtistDetails={details}
      initialArtistSongs={songs}
      initialArtistAlbums={albums}
    />
  );
}
