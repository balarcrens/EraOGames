import { Suspense } from "react";
import PremiumLobby from "@/components/PremiumLobby";
import { games, categories } from "@/data/games";

export const metadata = {
  title: "Free Online Games to Play in Your Browser | EraOGames",
  description: "Play free online puzzle, action, racing, arcade, adventure, sports and multiplayer games in your browser. Browse the EraOGames collection—no installation needed.",
  alternates: {
    canonical: "https://eraogames.vercel.app/",
  },
  openGraph: {
    title: "Free Online Games to Play in Your Browser | EraOGames",
    description: "Browse free puzzle, action, racing, arcade, adventure, sports and multiplayer games. Play in your browser with no installation needed.",
    url: "https://eraogames.vercel.app/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Games to Play in Your Browser | EraOGames",
    description: "Browse free online games and play in your browser—no installation needed.",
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
  return (
    <div className="w-full max-w-none">
      <Suspense fallback={<LobbyLoader />}>
        <PremiumLobby games={games} categories={categories} />
      </Suspense>
    </div>
  );
}
