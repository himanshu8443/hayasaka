import { getAlbumData } from "@/services/dataAPI";
import AlbumClient from "./AlbumClient";
import { buildAlbumJsonLd, serializeJsonLd } from "@/utils/structuredData";

export const revalidate = 86400;

export default async function AlbumPage({ params }) {
  const resolvedParams = await params;
  const albumId = resolvedParams?.albumId;
  const albumData = albumId ? await getAlbumData(albumId) : null;
  const jsonLd = buildAlbumJsonLd(albumData, albumId);

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      )}
      <AlbumClient albumId={albumId} initialAlbumData={albumData} />
    </>
  );
}
