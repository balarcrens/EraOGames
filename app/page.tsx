import { Suspense } from "react";
import PremiumLobby from "@/components/PremiumLobby";
import { games, categories } from "@/data/games";

export const metadata = {
  title: "EraOGames - Play Free Online Browser Games Instantly",
  description: "Experience 5,000+ free online browser games on EraOGames. Action, Racing, Puzzle, Arcade, and Sports titles ready to play instantly with zero downloads.",
  alternates: {
    canonical: "https://eraogames.vercel.app/",
  },
  openGraph: {
    title: "EraOGames - Free Instant Online Browser Games",
    description: "Play 5,000+ curated HTML5 & WebGL browser games with zero installation or downloads required.",
    url: "https://eraogames.vercel.app/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EraOGames - Play Free Online Games",
    description: "Play thousands of free online browser games instantly.",
  },
};

function LobbyLoader() {
  return (
    <div className="text-center py-24 font-sans">
      <div className="relative w-12 h-12 flex items-center justify-center mx-auto mb-4">
        <div className="absolute inset-0 border-4 border-dashed border-indigo-500 rounded-full animate-spin" />
      </div>
      <p className="text-sm text-slate-400 dark:text-slate-500 font-medium">Powering up the lobby cabinet...</p>
    </div>
  );
}

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "EraOGames",
    "url": "https://eraogames.vercel.app/",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://eraogames.vercel.app/games?search={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "EraOGames",
    "url": "https://eraogames.vercel.app/",
    "logo": "https://eraogames.vercel.app/favicon.ico",
  };

  return (
    <div className="w-full max-w-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Suspense fallback={<LobbyLoader />}>
        <PremiumLobby games={games} categories={categories} />
      </Suspense>
    </div>
  );
}
