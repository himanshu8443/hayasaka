// Single source of truth for SEO + metadata.
// Forks/clones should override NEXT_PUBLIC_SITE_URL in their own environment.

const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://hayasaka.8man.in"
).replace(/\/+$/, "");

export const SITE_URL = rawSiteUrl.startsWith("http")
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;

export const SITE_HOST = (() => {
  try {
    return new URL(SITE_URL).host;
  } catch {
    return "hayasaka.8man.in";
  }
})();

export const SITE_NAME = "Hayasaka";
export const SITE_BRAND = "Hayasaka Music";
export const SITE_TAGLINE = "Free Open-Source Music Streaming Web App";
export const GITHUB_URL = "https://github.com/himanshu8443/hayasaka";

export const DEFAULT_TITLE = `${SITE_NAME} - ${SITE_TAGLINE}`;
export const DEFAULT_DESCRIPTION =
  "Hayasaka is a free, open-source music streaming web app built with Next.js. Discover trending Bollywood, Hindi, Punjabi, English, and regional songs, browse albums and artists, and create custom playlists.";

export const DEFAULT_KEYWORDS = [
  "hayasaka",
  "hayasaka music",
  "hayasaka app",
  "hayasaka.8man.in",
  "open source music streaming",
  "music streaming web app",
  "online music player",
  "listen songs online",
  "hindi songs",
  "bollywood songs",
  "punjabi songs",
  "english songs",
  "tamil songs",
  "telugu songs",
  "trending songs",
  "music playlists",
];

export const OG_IMAGE = "/icon-512x512.png";
export const TWITTER_HANDLE = "@hayasaka_music";

export const ORG_CONTACT_EMAIL = "fryingpanuu@gmail.com";

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
