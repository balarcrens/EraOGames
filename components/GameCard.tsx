"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { Game } from "@/types";
import { Play, Eye, Star, Heart, ArrowRight } from "lucide-react";

interface GameCardProps {
  game: Game;
  index?: number;
  variant?: "overlay" | "below" | "popular" | "fresh";
}

export default function GameCard({ game, variant = "overlay", index = 0 }: GameCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  // Sync favorites state on mount and update
  useEffect(() => {
    const syncFav = () => {
      try {
        const favSlugs: string[] = JSON.parse(localStorage.getItem("eraogames_favorites") || "[]");
        setIsFavorite(favSlugs.includes(game.slug));
      } catch (_) {}
    };
    syncFav();
    window.addEventListener("favorites_updated", syncFav);
    return () => window.removeEventListener("favorites_updated", syncFav);
  }, [game.slug]);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const favSlugs: string[] = JSON.parse(localStorage.getItem("eraogames_favorites") || "[]");
      let nextFavs;
      if (favSlugs.includes(game.slug)) {
        nextFavs = favSlugs.filter((s) => s !== game.slug);
      } else {
        nextFavs = [...favSlugs, game.slug];
      }
      localStorage.setItem("eraogames_favorites", JSON.stringify(nextFavs));
      setIsFavorite(!favSlugs.includes(game.slug));
      window.dispatchEvent(new Event("favorites_updated"));
    } catch (_) {}
  };

  // Classic, professional uniform hover styling
  const getHoverBorderClass = () => {
    return "hover:border-indigo-500/45 dark:hover:border-violet-550/30 hover:shadow-[0_12px_28px_rgba(99,102,241,0.08)] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.65)]";
  };

  // Variant 1: Below Image Details (Trending Right Now style)
  if (variant === "below") {
    return (
      <Link
        href={`/game/${game.slug}`}
        className="block group w-full text-left"
        aria-label={`Play ${game.title}`}
      >
        <div className={`relative aspect-[16/11] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-white dark:bg-[#0C0F17] border border-slate-200 dark:border-slate-900/80 transition-all duration-500 ease-out group-hover:sm:scale-[1.03] group-hover:sm:-translate-y-1.5 ${getHoverBorderClass()}`}>
          <img
            src={game.thumbnail}
            alt={game.title}
            width={480}
            height={360}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          {/* Play button hover overlay - clean wash with premium central white play button */}
          <div className="absolute inset-0 bg-slate-950/20 dark:bg-black/30 opacity-100 sm:opacity-0 group-hover:sm:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[1px]">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-white text-slate-900 flex items-center justify-center shadow-lg transform scale-100 sm:scale-90 group-hover:sm:scale-100 transition-transform duration-300">
              <Play className="w-4.5 h-4.5 fill-current ml-0.5 text-indigo-600" />
            </div>
          </div>
          
          {/* Mini overlay tag on top-left */}
          <div className="absolute top-3 left-3 pointer-events-none z-10">
            {index === 0 ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[8px] font-extrabold uppercase bg-red-500 text-white rounded shadow-sm leading-none tracking-wider">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                Most played
              </span>
            ) : (
              <span className="px-2 py-0.5 text-[8px] font-bold uppercase bg-black/60 text-slate-200 border border-slate-800 rounded backdrop-blur-sm">
                {game.category}
              </span>
            )}
          </div>
        </div>

        {/* Text details below the image */}
        <div className="mt-3 px-1">
          <h3 className="font-sans font-bold text-sm text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-violet-400 transition-colors truncate">
            {game.title}
          </h3>
          <p className="text-[10px] text-slate-500 dark:text-slate-450 font-bold mt-1 uppercase tracking-wider flex items-center gap-1.5">
            <span>{game.category}</span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span>{new Intl.NumberFormat("en-US").format(game.plays)} listed plays</span>
          </p>
        </div>
      </Link>
    );
  }

  // Variant 2: Popular Card Frame (All Popular Titles style)
  if (variant === "popular") {
    return (
      <Link
        href={`/game/${game.slug}`}
        className={`relative flex flex-col justify-between h-full bg-white dark:bg-[#0C0F17] border border-slate-200 dark:border-slate-900 rounded-2xl p-3 transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1.5 group ${getHoverBorderClass()}`}
        aria-label={`Play ${game.title}`}
      >
        <div className="w-full">
          {/* Card image container */}
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-50 dark:bg-[#0C0F17] border border-slate-200 dark:border-slate-900/60 mb-3 shrink-0">
            <img
              src={game.thumbnail}
              alt={game.title}
              width={480}
              height={360}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            {/* Play button hover overlay */}
            <div className="absolute inset-0 bg-slate-950/20 dark:bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-white dark:bg-white text-slate-900 flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                <Play className="w-4 h-4 fill-current ml-0.5 text-indigo-600" />
              </div>
            </div>
          </div>

          {/* Interactive Favorite/Heart Absolute Button on Top-Right */}
          <button
            onClick={toggleFavorite}
            className={`absolute top-4 right-4 p-2 rounded-xl border transition-all z-20 shadow-md ${
              isFavorite
                ? "bg-rose-500 border-rose-500 text-white scale-105"
                : "bg-slate-950/40 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900/60 backdrop-blur-sm"
            }`}
            title={isFavorite ? "Remove from bookmarks" : "Save to bookmarks"}
            aria-label="Toggle favorite bookmark"
          >
            <Heart className={`w-3.5 h-3.5 ${isFavorite ? "fill-current" : ""}`} />
          </button>

          {/* Text Title details */}
          <div className="px-1 text-left">
            <h3 className="font-sans font-bold text-xs sm:text-sm text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-violet-400 transition-colors line-clamp-1 leading-snug">
              {game.title}
            </h3>
            <p className="text-[9px] text-slate-500 dark:text-slate-450 font-bold uppercase tracking-wider mt-1">
              {game.category}
            </p>
          </div>
        </div>
      </Link>
    );
  }

  // Variant 3: Fresh Release Card (Fresh Releases style)
  if (variant === "fresh") {
    const tags = ["NEW", "HOT", "NEW", "HOT"];
    const tag = tags[index % tags.length]!;
    const badgeColors = {
      NEW: "bg-cyan-400 text-slate-950 border-cyan-300/20",
      HOT: "bg-orange-500 text-white border-orange-400/20",
    };
    
    return (
      <Link
        href={`/game/${game.slug}`}
        className={`relative flex flex-col justify-between h-[200px] sm:h-[260px] rounded-2xl overflow-hidden bg-white dark:bg-[#0C0F17] border border-slate-200 dark:border-slate-900 transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1.5 group ${getHoverBorderClass()}`}
        aria-label={`Play fresh game ${game.title}`}
      >
        {/* Thumbnail Background */}
        <img
          src={game.thumbnail}
          alt={game.title}
          width={480}
          height={360}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Ambient Dark Gradient Layer for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent pointer-events-none" />

        {/* Top-Left Tag Badge */}
        <div className="absolute top-4 left-4 pointer-events-none z-10">
          <span className={`inline-flex items-center px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-widest border rounded leading-none shadow-sm ${badgeColors[tag as keyof typeof badgeColors]}`}>
            {tag}
          </span>
        </div>

        {/* Bottom Details Row */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-10 pointer-events-none">
          <div className="text-left flex-1 min-w-0 pr-2">
            <h3 className="font-sans font-bold text-sm sm:text-base text-white leading-tight uppercase line-clamp-1">
              {game.title}
            </h3>
            <p className="text-[9px] text-slate-300 font-bold uppercase tracking-wider mt-0.5">
              {game.category}
            </p>
          </div>

          {/* Action indicator arrow */}
          <div className="w-8 h-8 rounded-full bg-white/10 text-white group-hover:bg-white group-hover:text-slate-950 flex items-center justify-center transition-all duration-300 shrink-0 shadow-md">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </Link>
    );
  }

  // Default Variant: Standard Overlay (Home page shelf standard / fallback style)
  return (
    <div className="w-full h-full relative overflow-hidden rounded-xl md:rounded-2xl">
      <Link
        href={`/game/${game.slug}`}
        className={`w-full h-full block group relative overflow-hidden bg-white dark:bg-[#0C0F17] shadow-premium border border-slate-200 dark:border-slate-900/60 transition-all duration-500 ease-out hover:scale-[1.03] hover:-translate-y-1.5 ${getHoverBorderClass()}`}
        aria-label={`Play ${game.title}. Listed rating: ${game.rating.toFixed(1)} out of 5`}
      >
        <div className="absolute inset-0 w-full h-full">
          <img
            src={game.thumbnail}
            alt={game.title}
            width={480}
            height={360}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/20 to-transparent pointer-events-none" />

        {/* Hover play button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white text-slate-900 shadow-xl scale-90 group-hover:scale-100 transition-all duration-300 ease-out">
            <Play className="w-4.5 h-4.5 fill-current ml-0.5 text-indigo-600" />
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3 pointer-events-none z-10">
          <span className="inline-flex items-center px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider bg-black/60 text-slate-200 border border-slate-800 rounded backdrop-blur-sm leading-none">
            {game.category}
          </span>
        </div>

        {/* Catalogue-listed rating */}
        <div className="absolute top-3 right-3 flex items-center gap-0.5 px-2 py-0.5 bg-emerald-500 text-white text-[8px] font-bold rounded tracking-wide pointer-events-none shadow-sm z-10">
          <Star className="w-2.5 h-2.5 fill-current shrink-0" />
          <span>{game.rating.toFixed(1)}</span>
        </div>

        {/* Bottom text */}
        <div className="absolute bottom-0 left-0 right-0 px-3.5 pb-3.5 pt-6 pointer-events-none z-10">
          <h3 className="font-sans font-bold leading-tight line-clamp-1 text-white text-xs sm:text-sm tracking-wide">
            {game.title}
          </h3>
          <div className="flex items-center gap-1 mt-1 text-[9px] text-slate-400 font-medium uppercase tracking-wider">
            <Eye className="w-3 h-3 shrink-0" />
            <span>{new Intl.NumberFormat("en-US").format(game.plays)} listed plays</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
