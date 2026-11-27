import Link from "next/link";
import HomeClient from "./HomeClient";
import { homePageData } from "@/services/dataAPI";
import { GITHUB_URL, SITE_NAME, SITE_URL } from "@/utils/siteConfig";
import { extractCatalogLinks, slimHomePageData } from "@/utils/catalogLinks";

export const revalidate = 3600;

export const metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

export default async function Home() {
  const [initialData, catalog] = await Promise.all([
    homePageData(["english"]),
    homePageData(["english", "hindi", "punjabi"]),
  ]);

  const slimInitialData = slimHomePageData(initialData);
  const { playlists, albums, artists } = extractCatalogLinks(
    catalog || initialData,
  );

  return (
    <div>
      <HomeClient initialData={slimInitialData} />
      <footer className="w-11/12 mx-auto mt-14 pt-6 border-t border-white/10 text-sm text-gray-400 pb-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="max-w-2xl">
            {SITE_NAME} is a free, open-source music streaming web app built
            with Next.js. Browse charts, explore albums and artists, and create
            custom playlists.
          </p>
          <div className="flex items-center gap-5 flex-shrink-0">
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <Link href="/dmca" className="hover:text-white transition-colors">
              DMCA
            </Link>
          </div>
        </div>
        {playlists.length > 0 && (
          <nav
            aria-label="Charts and playlists"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-400"
          >
            <span className="text-gray-300 font-medium">
              Charts &amp; Playlists:
            </span>
            {playlists.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
        {albums.length > 0 && (
          <nav
            aria-label="Trending albums"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-400"
          >
            <span className="text-gray-300 font-medium">Albums:</span>
            {albums.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
        {artists.length > 0 && (
          <nav
            aria-label="Popular artists"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-400"
          >
            <span className="text-gray-300 font-medium">Artists:</span>
            {artists.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </footer>
    </div>
  );
}
