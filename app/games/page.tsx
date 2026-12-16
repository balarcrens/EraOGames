import { Suspense } from "react";
import GamesClient from "@/components/GamesClient";
import { games, categories } from "@/data/games";
import { GamepadIcon } from "@/components/Icons";

export const metadata = {
  title: "Browse Free Online Games | EraOGames",
  description: "Search and browse free online games across action, puzzle, racing, arcade, adventure, sports, and multiplayer categories.",
  alternates: {
    canonical: "/games/",
  },
};

function GamesExplorerLoader() {
  return (
    <div className="text-center py-24 font-hand">
      <div className="relative w-12 h-12 flex items-center justify-center mx-auto mb-4">
        <div className="absolute inset-0 border-4 border-dashed border-[#2d2d2d] dark:border-[#fdfbf7] rounded-full animate-spin" />
      </div>
      <p className="text-sm text-[#2d2d2d]/50 dark:text-[#fdfbf7]/50">Opening the game cabinet...</p>
    </div>
  );
}

export default function GamesPage() {
  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
      <div className="flex items-center gap-3.5 mb-8">
        <div className="w-12 h-12 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-center text-indigo-600 dark:text-violet-400 rounded-xl"
        >
          <GamepadIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-800 dark:text-white tracking-wide">
            Arcade Room
          </h1>
          <p className="text-slate-400 dark:text-slate-500 text-sm font-semibold">
            Browse and search <span className="text-slate-800 dark:text-white font-bold">{games.length}</span> free online games
          </p>
        </div>
      </div>

      <Suspense fallback={<GamesExplorerLoader />}>
        <GamesClient games={games} categories={categories} />
      </Suspense>
    </div>
  );
}

