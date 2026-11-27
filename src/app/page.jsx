import Link from "next/link";
import HomeClient from "./HomeClient";
import { homePageData } from "@/services/dataAPI";
import { GITHUB_URL, SITE_NAME, SITE_URL } from "@/utils/siteConfig";

export const revalidate = 3600;

export const metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

export default async function Home() {
  const initialData = await homePageData(["english"]);
  const charts = Array.isArray(initialData?.charts)
    ? initialData.charts.filter((chart) => chart?.id).slice(0, 6)
    : [];

  return (
    <div>
      <HomeClient initialData={initialData} />
      <footer className="w-11/12 mx-auto mt-14 pt-6 border-t border-white/10 text-sm text-gray-400 pb-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="max-w-2xl">
            {SITE_NAME} is a free, open-source music streaming web app built
            with Next.js. Browse charts, explore albums and artists, and create
            custom playlists.
          </p>
          <div className="flex items-center gap-5 flex-shrink-0">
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
        {charts.length > 0 && (
          <nav
            aria-label="Popular charts"
            className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-400"
          >
            <span className="text-gray-300 font-medium">Charts:</span>
            {charts.map((chart) => (
              <Link
                key={chart.id}
                href={`/playlist/${chart.id}`}
                className="hover:text-white transition-colors"
              >
                {chart?.title || chart?.name || "Featured Chart"}
              </Link>
            ))}
          </nav>
        )}
      </footer>
    </div>
  );
}
