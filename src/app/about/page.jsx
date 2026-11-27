import Link from "next/link";
import { GITHUB_URL, SITE_NAME, SITE_URL } from "@/utils/siteConfig";
import { buildAboutJsonLd, serializeJsonLd } from "@/utils/structuredData";

export const metadata = {
  title: `About ${SITE_NAME}`,
  description: `Learn about ${SITE_NAME} — an open-source Next.js music streaming web player with synced lyrics, custom playlists, multi-language discovery, and installable PWA support.`,
  alternates: { canonical: `${SITE_URL}/about` },
  robots: { index: true, follow: true },
};

const FEATURES = [
  {
    title: "Clean, Ad-Free Listening",
    description:
      "Stream tracks, albums, and curated charts directly in your browser without ad interruptions or paywalls.",
  },
  {
    title: "Synced Lyrics & Ambient Player",
    description:
      "Follow along with time-synced lyrics via LRCLIB, switch between mini and fullscreen views, and enjoy album-art ambient theming.",
  },
  {
    title: "Custom Playlists & Favourites",
    description:
      "Sign in to save favourite tracks, build and organize custom playlists, and pick up where you left off with Listen Again history.",
  },
  {
    title: "Multi-Language Music Discovery",
    description:
      "Filter the home feed across English, Hindi, Punjabi, Haryanvi, Rajasthani, Tamil, Telugu, and Odia catalogs.",
  },
  {
    title: "Installable Progressive Web App",
    description:
      "Install Hayasaka on desktop or mobile as a lightweight PWA with media session controls and responsive navigation.",
  },
  {
    title: "Open-Source Next.js Architecture",
    description:
      "Built openly on GitHub by himanshu8443 using Next.js App Router, Redux Toolkit, NextAuth, and MongoDB.",
  },
];

const FAQS = [
  {
    question: "What is Hayasaka?",
    answer:
      "Hayasaka is a free, open-source music streaming web application built with Next.js. It lets listeners browse trending charts, explore albums and artists, view synced lyrics, and manage personal playlists in a fast web player.",
  },
  {
    question: "Which URL is the official Hayasaka web app?",
    answer:
      "The official live deployment maintained by the creator (himanshu8443) is https://hayasaka.8man.in. Because the repository is open source, community forks exist on other URLs, so bookmarking hayasaka.8man.in ensures you get the latest features and security updates.",
  },
  {
    question: "Is Hayasaka free and do I need an account?",
    answer:
      "Yes, Hayasaka is completely free to use. You can search, browse charts, and stream music immediately without an account. Creating a free account is only needed if you want to sync favourites and personal playlists across devices.",
  },
  {
    question: "Which music languages are supported?",
    answer:
      "Hayasaka lets you customize your feed across English, Hindi, Punjabi, Haryanvi, Rajasthani, Tamil, Telugu, and Odia, and search across Bollywood, indie, and international catalogs.",
  },
  {
    question: "Is Hayasaka open source?",
    answer:
      "Yes. The full source code is publicly available on GitHub at https://github.com/himanshu8443/hayasaka under an open-source license.",
  },
];

export default function AboutPage() {
  const jsonLd = buildAboutJsonLd(FAQS);

  return (
    <div className="w-11/12 max-w-4xl mt-14 sm:mt-16 mx-auto text-white min-h-screen pb-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <header className="mb-10">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#00e6e6] bg-[#00e6e6]/10 border border-[#00e6e6]/30 rounded-full px-3 py-1 mb-4">
          Official Deployment · hayasaka.8man.in
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          About {SITE_NAME}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-gray-300 leading-relaxed">
          {SITE_NAME} is an open-source music streaming web player built with
          Next.js and maintained by{" "}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="text-[#00e6e6] hover:underline"
          >
            himanshu8443 on GitHub
          </a>
          . Deployed officially at{" "}
          <Link href="/" className="text-[#00e6e6] hover:underline">
            {SITE_URL}
          </Link>
          , it pairs a clean, distraction-free listening interface with smart
          queue recommendations, synced lyrics, and multi-language charts.
        </p>
      </header>

      <section aria-labelledby="features-heading" className="mb-12">
        <h2
          id="features-heading"
          className="text-2xl font-bold text-white mb-5"
        >
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-[#030d1a]/85 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            >
              <h3 className="text-base font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="mb-12">
        <h2 id="faq-heading" className="text-2xl font-bold text-white mb-5">
          Frequently Asked Questions
        </h2>
        <div className="bg-[#030d1a]/85 backdrop-blur-xl border border-white/10 rounded-2xl p-5 sm:p-7 space-y-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          {FAQS.map((faq, index) => (
            <div key={faq.question}>
              {index > 0 && <div className="h-px bg-white/10 mb-6" />}
              <h3 className="text-base font-semibold text-white">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm text-gray-300 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
        <Link
          href="/"
          className="bg-[#00e6e6] text-black font-semibold px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
        >
          Start Listening
        </Link>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="border border-white/15 bg-white/5 text-white font-medium px-5 py-2.5 rounded-xl hover:border-[#00e6e6] hover:text-[#00e6e6] transition-colors"
        >
          View Source on GitHub
        </a>
        <Link
          href="/dmca"
          className="text-sm text-gray-400 hover:text-white transition-colors ml-auto"
        >
          DMCA Policy
        </Link>
      </footer>
    </div>
  );
}
