"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import type { Game, GameCategory } from "@/types";
import type { GeneratedGameContent } from "@/data/gameContentGenerator";
import GameGrid from "@/components/GameGrid";
import {
  Home,
  ChevronRight,
  Eye,
  Gamepad2,
  BookOpen,
  Keyboard,
  HelpCircle,
  ChevronDown,
  Swords,
  Car,
  Brain,
  Compass,
  Users,
  Trophy,
  Gamepad,
  Maximize2,
  Minimize2,
  RotateCcw,
  Tv,
  Laptop,
  Smartphone,
  Sparkles,
  MessageSquare,
  Star,
  Share2,
  Heart,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

const detailIconMap: Record<GameCategory, React.ComponentType<{ className?: string }>> = {
  Action: Swords,
  Racing: Car,
  Puzzle: Brain,
  Adventure: Compass,
  Multiplayer: Users,
  Sports: Trophy,
  Arcade: Gamepad,
};

interface GameDetailClientProps {
  game: Game;
  richContent: GeneratedGameContent;
  related: readonly Game[];
  suggested?: readonly Game[];
}

export default function GameDetailClient({ game, richContent, related, suggested = [] }: GameDetailClientProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // States
  const [activeTab, setActiveTab] = useState<"overview" | "controls" | "strategy" | "specs" | "reviews">("overview");
  const [reviewsList, setReviewsList] = useState<{ name: string; rating: number; text: string; date: string }[]>([]);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);

  useEffect(() => {
    setActiveTab("overview");
  }, [game.slug]);
  
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Track recently played in LocalStorage
  useEffect(() => {
    try {
      const historySlugs: string[] = JSON.parse(localStorage.getItem("eraogames_history") || "[]");
      const updated = [game.slug, ...historySlugs.filter((s) => s !== game.slug)].slice(0, 20);
      localStorage.setItem("eraogames_history", JSON.stringify(updated));
      window.dispatchEvent(new Event("game_played"));
    } catch (_) {}
  }, [game.slug]);

  // Sync favorites state
  useEffect(() => {
    try {
      const favs: string[] = JSON.parse(localStorage.getItem("eraogames_favorites") || "[]");
      setIsFavorite(favs.includes(game.slug));
    } catch (_) {}
  }, [game.slug]);

  const toggleFavorite = () => {
    try {
      const favs: string[] = JSON.parse(localStorage.getItem("eraogames_favorites") || "[]");
      let updated: string[];
      if (favs.includes(game.slug)) {
        updated = favs.filter((s) => s !== game.slug);
        setIsFavorite(false);
      } else {
        updated = [...favs, game.slug];
        setIsFavorite(true);
      }
      localStorage.setItem("eraogames_favorites", JSON.stringify(updated));
      window.dispatchEvent(new Event("favorites_updated"));
    } catch (_) {}
  };

  // Sync reviews from LocalStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(`eraogames_reviews_${game.slug}`);
      setReviewsList(stored ? JSON.parse(stored) : []);
    } catch (_) {}
  }, [game.slug]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim()) return;
    const newRev = {
      name: newReviewName.trim(),
      rating: newReviewRating,
      text: newReviewText.trim(),
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
    };
    const updated = [newRev, ...reviewsList];
    setReviewsList(updated);
    try {
      localStorage.setItem(`eraogames_reviews_${game.slug}`, JSON.stringify(updated));
    } catch (_) {}
    setNewReviewName("");
    setNewReviewText("");
    setNewReviewRating(5);
  };

  // Fullscreen handlers
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFS =
        document.fullscreenElement === containerRef.current ||
        document.fullscreenElement === iframeRef.current ||
        (document as any).webkitFullscreenElement === containerRef.current ||
        (document as any).webkitFullscreenElement === iframeRef.current;
      setIsFullscreen(!!isFS);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
    };
  }, []);

  const handleFullscreen = () => {
    const iframe = iframeRef.current;
    const container = containerRef.current;
    if (!container) return;

    if (!document.fullscreenElement && !(document as any).webkitFullscreenElement) {
      if (iframe && iframe.requestFullscreen) {
        iframe.requestFullscreen().catch(() => {
          if (container.requestFullscreen) container.requestFullscreen();
        });
      } else if (container.requestFullscreen) {
        container.requestFullscreen();
      } else if ((container as any).webkitRequestFullscreen) {
        (container as any).webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        (document as any).webkitExitFullscreen();
      }
    }
  };

  const handleReload = () => {
    if (iframeRef.current) {
      setIsLoading(true);
      iframeRef.current.src = game.embedUrl;
    }
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 3000);
    }
  };

  const CategoryIcon = detailIconMap[game.category];
  const detailTabs: {
    id: "overview" | "controls" | "strategy" | "specs" | "reviews";
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "overview", label: "Overview", icon: Gamepad2 },
    ...(richContent.desktopControls.length || richContent.mobileControls.length
      ? [{ id: "controls" as const, label: "Controls", icon: Keyboard }]
      : []),
    ...(richContent.winningStrategies.length ||
    richContent.beginnerTips.length ||
    richContent.advancedTips.length ||
    richContent.commonMistakes.length
      ? [{ id: "strategy" as const, label: "Tips", icon: Trophy }]
      : []),
    { id: "specs", label: "Game details", icon: Laptop },
    { id: "reviews", label: `Your notes (${reviewsList.length})`, icon: MessageSquare },
  ];

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 font-sans text-slate-800 dark:text-slate-100">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs md:text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium">
        <Link href="/" className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-violet-400 transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Home</span>
        </Link>
        <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
        <Link href="/games" className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-violet-400 transition-colors">
          <Gamepad2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Games</span>
        </Link>
        <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
        <Link href={`/category/${game.category.toLowerCase()}`} className="hover:text-indigo-600 dark:hover:text-violet-400 transition-colors">
          {game.category}
        </Link>
        <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
        <span className="text-slate-700 dark:text-slate-200 font-semibold truncate max-w-[140px] sm:max-w-[240px]">
          {game.title}
        </span>
      </nav>

      {/* Game Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-start gap-4">
          <div className="hidden sm:flex w-16 h-16 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 shadow-md items-center justify-center shrink-0 rounded-2xl text-indigo-600 dark:text-violet-400">
            {CategoryIcon ? <CategoryIcon className="w-8 h-8" /> : <Gamepad2 className="w-8 h-8" />}
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
              {game.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs md:text-sm font-semibold">
              <Link
                href={`/category/${game.category.toLowerCase()}`}
                className="flex items-center gap-1.5 px-3 py-1 bg-violet-50 dark:bg-violet-950/50 text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-800/50 rounded-full hover:border-violet-500 transition-colors"
              >
                {CategoryIcon && <CategoryIcon className="w-3.5 h-3.5" />}
                <span>{game.category}</span>
              </Link>
              <span className="text-slate-500 dark:text-slate-400">
                Listed rating: {game.rating.toFixed(1)} / 5
              </span>
              <span className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                <Eye className="w-4 h-4" />
                <span>{game.plays.toLocaleString()} listed plays</span>
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls Header */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={toggleFavorite}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all shadow-sm ${
              isFavorite
                ? "bg-red-500 text-white border-red-600 shadow-red-500/20"
                : "bg-white dark:bg-[#121824] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-red-400 hover:text-red-500"
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? "fill-current" : ""}`} />
            <span>{isFavorite ? "Favorited" : "Favorite"}</span>
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-violet-400 transition-all shadow-sm"
          >
            <Share2 className="w-4 h-4" />
            <span>{shareCopied ? "Link Copied!" : "Share"}</span>
          </button>

          <button
            onClick={handleReload}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-violet-400 transition-all shadow-sm"
            title="Reload Cabinet"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Reload</span>
          </button>

          <button
            onClick={() => setIsTheaterMode(!isTheaterMode)}
            className={`flex items-center gap-1.5 px-3.5 py-2 border rounded-xl text-xs font-bold transition-all shadow-sm ${
              isTheaterMode
                ? "bg-indigo-600 text-white border-indigo-700"
                : "bg-white dark:bg-[#121824] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-500"
            }`}
            title="Toggle Theater Mode"
          >
            <Tv className="w-4 h-4" />
            <span className="hidden sm:inline">Theater</span>
          </button>

          <button
            onClick={handleFullscreen}
            className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-md hover:scale-105"
            title="Fullscreen Mode"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span>{isFullscreen ? "Exit" : "Fullscreen"}</span>
          </button>
        </div>
      </div>

      {/* Arcade Game Cabinet Container */}
      {(() => {
        const isPortrait = game.orientation === "portrait";
        return (
          <div
            ref={containerRef}
            className={
              isFullscreen
                ? "fixed inset-0 z-50 rounded-none w-screen h-screen m-0 p-0 bg-black flex flex-col items-center justify-center overflow-hidden"
                : `w-full mb-8 ${isTheaterMode ? "max-w-none" : isPortrait ? "max-w-lg mx-auto" : "max-w-5xl mx-auto"}`
            }
          >
            <div
              className={
                isFullscreen
                  ? "w-full h-full bg-black border-none p-0 relative flex flex-col justify-center items-center"
                  : "bg-[#0b0f19] border border-slate-800/80 rounded-2xl shadow-2xl overflow-hidden p-2 md:p-3 relative"
              }
            >
              {/* Top Marquee Bar */}
              {!isFullscreen && (
                <div className="flex items-center justify-between px-3 py-1.5 bg-slate-950/90 rounded-t-xl mb-2 text-[10px] sm:text-xs font-mono text-slate-400 border-b border-slate-800/60">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-emerald-400 font-bold uppercase tracking-wider">
                      {isPortrait ? "PORTRAIT MODE" : "BROWSER GAME"}
                    </span>
                  </div>
                  <div className="font-display font-extrabold text-slate-200 tracking-widest uppercase truncate max-w-[180px] sm:max-w-none">
                    ERA-OG CABINET: {game.title}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400 font-bold">Listed ★ {game.rating.toFixed(1)}</span>
                  </div>
                </div>
              )}

              {/* Iframe Viewport */}
              <div
                className={
                  isFullscreen
                    ? "relative bg-black overflow-hidden w-full h-full flex-1 border-none rounded-none"
                    : isTheaterMode
                    ? "relative bg-black overflow-hidden rounded-xl border border-slate-900 w-full h-[75vh]"
                    : isPortrait
                    ? "relative bg-black overflow-hidden rounded-xl border border-slate-900 w-full aspect-[9/16] max-h-[72vh] min-h-[460px] mx-auto"
                    : "relative bg-black overflow-hidden rounded-xl border border-slate-900 w-full aspect-[16/9] min-h-[300px] sm:min-h-[420px] md:min-h-[500px]"
                }
              >
                {isLoading && (
                  <div className="absolute inset-0 z-30 bg-[#080b11] flex flex-col items-center justify-center transition-opacity duration-300">
                    {game.bannerImage && (
                      <img
                        src={game.bannerImage}
                        alt={game.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-20 filter blur-md"
                      />
                    )}
                    <div className="relative z-10 flex flex-col items-center gap-4 text-center p-4">
                      <div className="relative w-14 h-14 flex items-center justify-center">
                        <div className="absolute inset-0 border-4 border-dashed border-indigo-500 rounded-full animate-spin" />
                        <Gamepad className="w-7 h-7 text-indigo-500 animate-pulse" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-base font-display font-bold text-slate-200 tracking-wide uppercase">
                          Loading {game.title}…
                        </h3>
                        <p className="text-xs text-slate-400 font-mono">
                          LOADING GAME CONTENT
                        </p>
                      </div>
                    </div>
                  </div>
                )}

            {isFullscreen && (
              <button
                onClick={handleFullscreen}
                className="absolute top-4 right-4 z-40 bg-slate-950/80 text-white p-3 rounded-full shadow-2xl hover:scale-110 transition-transform border border-slate-700"
                title="Exit Fullscreen"
              >
                <Minimize2 className="w-6 h-6" />
              </button>
            )}

            <iframe
              ref={iframeRef}
              src={game.embedUrl}
              className="absolute inset-0 w-full h-full bg-[#080b11] border-none"
              allowFullScreen
              onLoad={() => setIsLoading(false)}
              allow="autoplay; fullscreen; pointer-lock; gamepad"
              title={game.title}
            />
          </div>
        </div>
      </div>
    );
  })()}

      <aside
        aria-label="Advertisement"
        className="mx-auto mb-8 flex max-w-5xl flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm dark:border-slate-800 dark:bg-[#121824] sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">Advertisement</p>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            Sponsored link opens an external website.
          </p>
        </div>
        <a
          href="https://araplhn.org/4/95834b1e5fed763a31de5bcfa9c09155"
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className="inline-flex min-h-10 items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          Visit sponsor
        </a>
        <Script
          id="adsterra-popunder-native"
          src="https://abscloud.org/1/6ff77b1bc334d70d3abe793b302c5fe6"
          data-cfasync="false"
          strategy="lazyOnload"
        />
      </aside>

      {/* Quick Specs Cards Grid */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Category", value: game.category },
          { label: "Listed rating", value: `${game.rating.toFixed(1)} / 5` },
          { label: "Listed plays", value: game.plays.toLocaleString() },
          { label: "Tags", value: game.tags?.join(", ") || "Not listed" },
        ].map((item, i) => (
          <div
            key={i}
            className="p-3.5 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 rounded-xl shadow-sm text-left"
          >
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">
              {item.label}
            </p>
            <p className="text-xs md:text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="w-full mb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap -mb-px gap-2 text-xs md:text-sm font-semibold overflow-x-auto scrollbar-none">
          {detailTabs.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3.5 border-b-2 font-display text-xs sm:text-sm uppercase tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? "border-indigo-600 dark:border-violet-500 text-indigo-600 dark:text-violet-400 font-bold"
                    : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                <TabIcon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Contents */}
      <div className="w-full space-y-8 mb-12">
        {/* Tab 1: Overview & Mechanics */}
        <div className={activeTab === "overview" ? "space-y-8 animate-fade-in" : "hidden"}>
          <div className={`grid gap-6 ${richContent.features.length > 0 ? "md:grid-cols-3" : "md:grid-cols-1"}`}>
            <div className={richContent.features.length > 0 ? "space-y-6 md:col-span-2" : "space-y-6"}>
              {/* Detailed Overview */}
              <article className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm text-left">
                <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
                  <Gamepad2 className="w-5 h-5 text-indigo-600 dark:text-violet-400" />
                  <span>About {game.title}</span>
                </h2>
                <div className="space-y-4 text-sm md:text-base text-slate-650 dark:text-slate-350 leading-relaxed font-medium">
                  {richContent.overview.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </article>

              {/* Gameplay Mechanics & Objectives */}
              <article className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm text-left">
                <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
                  <BookOpen className="w-5 h-5 text-indigo-600 dark:text-violet-400" />
                  <span>How To Play & Gameplay Loop</span>
                </h2>
                <div className="space-y-4 text-sm md:text-base text-slate-650 dark:text-slate-350 leading-relaxed font-medium mb-6">
                  {richContent.howToPlay.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {richContent.objectives.length > 0 && (
                  <>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white mb-3">
                      Primary Gameplay Objectives
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                      {richContent.objectives.map((obj, i) => (
                        <li key={i} className="flex items-start gap-2 p-2.5 bg-slate-50 dark:bg-[#0c1020]/40 rounded-xl border border-slate-150 dark:border-slate-800/60">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </article>
            </div>

            {/* Publisher-supplied game tags */}
            {richContent.features.length > 0 && (
              <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm dark:border-slate-800 dark:bg-[#121824]">
                <h2 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">
                  Game tags
                </h2>
                <ul className="flex flex-wrap gap-2">
                  {richContent.features.map((feature) => (
                    <li
                      key={feature}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>

        {/* Tab 2: Controls & Layout */}
        <div className={activeTab === "controls" ? "space-y-8 animate-fade-in text-left" : "hidden"}>
          <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm">
            <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <Keyboard className="w-5 h-5 text-indigo-600 dark:text-violet-400" />
              <span>Complete Controls Reference Layout</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Desktop Controls Table */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white flex items-center gap-2">
                  <Laptop className="w-4 h-4 text-indigo-500" />
                  <span>Desktop PC & Laptop Shortcuts</span>
                </h3>
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <div className="divide-y divide-slate-150 dark:divide-slate-800/80 text-xs sm:text-sm">
                    {richContent.desktopControls.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 hover:bg-slate-50 dark:hover:bg-slate-900/40">
                        <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-mono font-bold text-indigo-600 dark:text-violet-400">
                          {item.key}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300 font-medium text-right">
                          {item.action}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Touch Gestures Table */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-500" />
                  <span>Mobile & Tablet Touch Gestures</span>
                </h3>
                <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <div className="divide-y divide-slate-150 dark:divide-slate-800/80 text-xs sm:text-sm">
                    {richContent.mobileControls.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 hover:bg-slate-50 dark:hover:bg-slate-900/40">
                        <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-lg text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          {item.key}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300 font-medium text-right">
                          {item.action}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab 3: Strategy & Pro Tips */}
        <div className={activeTab === "strategy" ? "space-y-8 animate-fade-in text-left" : "hidden"}>
          <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm">
            <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>Winning Strategies & Tactical Guide</span>
            </h2>

            {/* 3-Phase Roadmap */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {richContent.winningStrategies.map((strat, i) => (
                <div key={i} className="p-5 bg-slate-50 dark:bg-[#0c1020]/40 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-2">
                  <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-violet-400 uppercase tracking-widest block">
                    {strat.step}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {strat.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    {strat.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Beginner vs Advanced Tips & Pitfalls */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-5 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Beginner Strategy Tips</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 font-medium">
                  {richContent.beginnerTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-violet-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Advanced Score Chasing</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 font-medium">
                  {richContent.advancedTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-indigo-500 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-red-500 dark:text-red-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Common Mistakes to Avoid</span>
                </h3>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 font-medium">
                  {richContent.commonMistakes.map((mistake, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Tab 4: Pros/Cons & Specs */}
        <div className={activeTab === "specs" ? "space-y-8 animate-fade-in text-left" : "hidden"}>
          <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm space-y-8">
            <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <Laptop className="w-5 h-5 text-indigo-600 dark:text-violet-400" />
              <span>Game Details</span>
            </h2>

            <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <div className="divide-y divide-slate-150 dark:divide-slate-800/80 text-xs sm:text-sm">
                {[
                  { label: "Game Title", val: game.title },
                  { label: "Category", val: game.category },
                  { label: "Listed rating", val: `${game.rating.toFixed(1)} / 5` },
                  { label: "Listed plays", val: game.plays.toLocaleString() },
                  { label: "Tags", val: game.tags?.join(", ") || "Not listed" },
                  { label: "Game provider", val: "Third-party hosted" },
                ].map((row, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 p-3.5 hover:bg-slate-50 dark:hover:bg-slate-900/40">
                    <span className="font-bold text-slate-800 dark:text-slate-200">{row.label}</span>
                    <span className="sm:col-span-2 text-slate-600 dark:text-slate-400 font-medium">{row.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tab 5: Player Reviews & Commenting */}
        <div className={activeTab === "reviews" ? "space-y-8 animate-fade-in text-left" : "hidden"}>
          <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm space-y-6">
            <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
              <MessageSquare className="w-5 h-5 text-indigo-600 dark:text-violet-400" />
              <span>Your Notes for This Game</span>
            </h2>

            <form onSubmit={handleAddReview} className="p-5 bg-slate-50 dark:bg-[#0c1020]/40 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-4">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-white">
                  Save a note about {game.title}
              </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Notes stay in this browser and are not shared with other players.
                </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="game-note-name" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Name</label>
                  <input
                      id="game-note-name"
                      name="name"
                    type="text"
                    required
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    placeholder="e.g. WASD_King"
                    className="w-full px-3.5 py-2 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Rating</span>
                  <div className="flex items-center gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewReviewRating(star)}
                        className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                        aria-label={`Rate ${star} out of 5`}
                        aria-pressed={star === newReviewRating}
                      >
                        <Star aria-hidden="true" className={`w-5 h-5 ${star <= newReviewRating ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-700"}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="game-note-text" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Note</label>
                <textarea
                  id="game-note-text"
                  name="note"
                  required
                  rows={3}
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="Write a note for yourself…"
                  className="w-full px-3.5 py-2 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-800 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shadow-sm"
              >
                Save Note
              </button>
            </form>

            <div className="space-y-4">
              {reviewsList.length === 0 && (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  You have not saved any notes for this game.
                </p>
              )}
              {reviewsList.map((rev, idx) => (
                <div key={idx} className="p-4 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-2 bg-white dark:bg-[#121824]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-indigo-50 dark:bg-violet-950/50 text-indigo-600 dark:text-violet-400 font-bold text-xs flex items-center justify-center border border-indigo-200 dark:border-violet-800/50">
                        {rev.name.charAt(0)}
                      </div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">{rev.name}</span>
                      <span className="text-[10px] text-slate-400">{rev.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-3.5 h-3.5 ${s <= rev.rating ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-700"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium pl-9">
                    {rev.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Game FAQs Accordion Section */}
      <section className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm text-left mb-12">
        <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800/80 pb-3 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-violet-400" />
          <span>Frequently Asked Questions ({game.title})</span>
        </h2>
        <div className="space-y-3">
          {richContent.faqs.map((faq, i) => {
            const isOpen = activeFaq === i;
            return (
              <div key={i} className="border border-slate-200 dark:border-slate-800/80 rounded-xl overflow-hidden">
                <button
                  onClick={() => setActiveFaq(isOpen ? null : i)}
                  className="w-full flex items-center justify-between text-left p-4 bg-white dark:bg-[#121824] hover:bg-slate-50 dark:hover:bg-slate-900/40 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="p-4 bg-slate-50 dark:bg-[#0c1020]/40 border-t border-slate-100 dark:border-slate-800/80 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Games in Same Category */}
      {related.length > 0 && (
        <section className="space-y-4 mb-12 text-left">
          <div className="flex items-center justify-between">
            <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white uppercase tracking-wide">
              More {game.category} Games
            </h2>
            <Link
              href={`/category/${game.category.toLowerCase()}`}
              className="text-xs font-bold text-indigo-600 dark:text-violet-400 hover:underline flex items-center gap-1"
            >
              <span>View All {game.category}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <GameGrid games={related} />
        </section>
      )}

      {/* Suggested Games Across Genres */}
      {suggested.length > 0 && (
        <section className="space-y-4 mb-12 text-left">
          <div className="flex items-center justify-between">
            <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white uppercase tracking-wide">
              Recommended Games
            </h2>
            <Link
              href="/games"
              className="text-xs font-bold text-indigo-600 dark:text-violet-400 hover:underline flex items-center gap-1"
            >
              <span>Explore All Games</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <GameGrid games={suggested} />
        </section>
      )}
    </div>
  );
}
