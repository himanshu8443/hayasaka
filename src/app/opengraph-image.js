import { renderOgImage } from "@/utils/ogImageRenderer";

export const alt = "Hayasaka - Free Open-Source Music Streaming Web App";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}
