import { getAlbumData } from "@/services/dataAPI";
import AlbumClient from "./AlbumClient";

export const revalidate = 86400;

export default async function AlbumPage({ params }) {
  const resolvedParams = await params;
  const albumId = resolvedParams?.albumId;
  const albumData = albumId ? await getAlbumData(albumId) : null;

  return <AlbumClient albumId={albumId} initialAlbumData={albumData} />;
}
