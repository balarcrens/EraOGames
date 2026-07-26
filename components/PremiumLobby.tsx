"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { Game, GameCategory } from "@/types";
import HeroSection from "./HeroSection";
import GameCard from "./GameCard";
import GameGrid from "./GameGrid";
import { blogPosts } from "@/data/blog";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Trophy,
  Flame,
  Clock,
  Star,
  Gamepad2,
  Swords,
  Car,
  Brain,
  Compass,
  Users,
  Gamepad,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Globe,
  HelpCircle,
  ChevronDown,
  BookOpen,
  ArrowRight,
  Layers,
  MessageSquare
} from "lucide-react";

interface PremiumLobbyProps {
  games: Game[];
  categories: { name: GameCategory }[];
}

const catIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Action: Swords,
  Racing: Car,
  Puzzle: Brain,
  Adventure: Compass,
  Multiplayer: Users,
  Sports: Trophy,
  Arcade: Gamepad,
};

export default function PremiumLobby({ games, categories }: PremiumLobbyProps) {
  const [recentlyPlayed, setRecentlyPlayed] = useState<Game[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [activeCollection, setActiveCollection] = useState<string>("brain");

  // Sync recently played history from LocalStorage
  useEffect(() => {
    const loadHistory = () => {
      try {
        const historySlugs: string[] = JSON.parse(localStorage.getItem("eraogames_history") || "[]");
        const filtered = historySlugs
          .map((slug) => games.find((g) => g.slug === slug))
          .filter((g): g is Game => !!g)
          .slice(0, 8);

        if (filtered.length === 0) {
          setRecentlyPlayed(games.slice(10, 18));
        } else {
          setRecentlyPlayed(filtered);
        }
      } catch (_) {
        setRecentlyPlayed(games.slice(10, 18));
      }
    };
    loadHistory();
    window.addEventListener("game_played", loadHistory);
    return () => window.removeEventListener("game_played", loadHistory);
  }, [games]);

  // Game Subsets
  const featuredGame = games[0] || games[1];
  const trendingGames = [...games].sort((a, b) => b.plays - a.plays).slice(0, 8);
  const topRatedGames = [...games].sort((a, b) => b.rating - a.rating).slice(0, 12);
  const freshReleases = [...games].reverse().slice(0, 8);
  const editorsPicks = games.filter((g) => g.rating >= 4.7).slice(0, 6);

  // Collection game filters
  const brainGames = games.filter((g) => g.category === "Puzzle").slice(0, 6);
  const racingGames = games.filter((g) => g.category === "Racing").slice(0, 6);
  const arcadeGames = games.filter((g) => g.category === "Arcade" || g.category === "Action").slice(0, 6);
  const sportsGames = games.filter((g) => g.category === "Sports").slice(0, 6);

  const getCollectionGames = () => {
    switch (activeCollection) {
      case "racing": return racingGames;
      case "arcade": return arcadeGames;
      case "sports": return sportsGames;
      default: return brainGames;
    }
  };

  // Scroll controls for shelves
  const scrollShelf = (id: string, direction: "left" | "right") => {
    const el = document.getElementById(id);
    if (el) {
      const scrollAmount = el.offsetWidth * 0.8;
      el.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // FAQs List
  const homepageFaqs = [
    {
      q: "Are all games on EraOGames 100% free to play?",
      a: "Yes, completely! Every game in our directory is 100% free with zero subscriptions, paywalls, or hidden costs.",
    },
    {
      q: "Do I need to download or install any files or software?",
      a: "No downloads are required. All games run directly inside your web browser using HTML5 and WebGL canvas technology.",
    },
    {
      q: "Can I play EraOGames titles on mobile phones and tablets?",
      a: "Yes! Our entire platform is responsive and optimized for touch controls on iOS, Android, tablets, and desktop computers.",
    },
    {
      q: "How does EraOGames save my high scores and game progress?",
      a: "Your game records, unlocked stages, and favorites save automatically in your browser's local storage memory.",
    },
  ];

  return (
    <div className="w-full space-y-16 pb-16 bg-slate-50 dark:bg-[#05070c] text-slate-800 dark:text-slate-100 font-sans">
      {/* 1. Hero Section */}
      <HeroSection />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 2. Key Platform Statistics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white dark:bg-[#0c1020]/80 border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-sm text-center">
          <div className="space-y-1">
            <p className="text-2xl md:text-3xl font-display font-extrabold text-indigo-600 dark:text-violet-400">5,000+</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Free Web Games</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl md:text-3xl font-display font-extrabold text-emerald-500">1.2M+</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Monthly Plays</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl md:text-3xl font-display font-extrabold text-amber-500">60 FPS</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">WebGL Performance</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl md:text-3xl font-display font-extrabold text-cyan-500">100%</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Free & Instant</p>
          </div>
        </div>

        {/* 3. Popular Categories Grid */}
        <section className="space-y-4 text-left">
          <div className="flex items-center justify-between">
            <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white uppercase tracking-wide">
              Popular Categories
            </h2>
            <Link
              href="/category/all"
              className="text-xs font-bold text-indigo-600 dark:text-violet-400 hover:underline flex items-center gap-1"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {categories.map((cat) => {
              const Icon = catIconMap[cat.name] || Gamepad2;
              const count = games.filter((g) => g.category === cat.name).length;
              return (
                <Link
                  key={cat.name}
                  href={`/category/${cat.name.toLowerCase()}`}
                  className="p-4 bg-white dark:bg-[#0c1020] border border-slate-200 dark:border-slate-800/80 rounded-2xl hover:border-indigo-500 dark:hover:border-violet-500 transition-all hover:-translate-y-1 shadow-sm text-center flex flex-col items-center group"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-indigo-600 dark:text-violet-400 group-hover:scale-110 transition-transform mb-2">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-violet-400 transition-colors">
                    {cat.name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">{count} games</span>
                </Link>
              );
            })}
            <Link
              href="/category/all"
              className="p-4 bg-white dark:bg-[#0c1020] border border-slate-200 dark:border-slate-800/80 rounded-2xl hover:border-indigo-500 dark:hover:border-violet-500 transition-all hover:-translate-y-1 shadow-sm text-center flex flex-col items-center group"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-violet-950/50 flex items-center justify-center text-indigo-600 dark:text-violet-400 group-hover:scale-110 transition-transform mb-2">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-violet-400 transition-colors">
                Browse All
              </span>
              <span className="text-[10px] text-slate-400 font-medium">5,000+ games</span>
            </Link>
          </div>
        </section>

        {/* 4. Trending Games Horizontal Shelf */}
        <section className="space-y-4 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                Trending Right Now
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollShelf("trending-shelf", "left")}
                className="w-8 h-8 rounded-lg bg-white dark:bg-[#0c1020] border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollShelf("trending-shelf", "right")}
                className="w-8 h-8 rounded-lg bg-white dark:bg-[#0c1020] border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            id="trending-shelf"
            className="flex gap-4 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-2"
          >
            {trendingGames.map((game, idx) => (
              <div key={game.id} className="w-[220px] sm:w-[260px] shrink-0 snap-start">
                <GameCard game={game} index={idx} variant="below" />
              </div>
            ))}
          </div>
        </section>

        {/* 5. Recently Played / Recommended Shelf */}
        {recentlyPlayed.length > 0 && (
          <section className="space-y-4 text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-500" />
                <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                  Continue Playing & Recommended
                </h2>
              </div>
            </div>
            <GameGrid games={recentlyPlayed.slice(0, 8)} />
          </section>
        )}

        {/* 6. Featured Spotlight Hero Game */}
        {featuredGame && (
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-900 via-indigo-900 to-slate-950 p-6 md:p-10 border border-violet-800/40 text-left shadow-xl">
            <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/20 border border-violet-400/30 rounded-full text-violet-300 font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>EDITOR SPOTLIGHT GAME</span>
                </div>
                <h3 className="text-2xl md:text-4xl font-display font-extrabold text-white leading-tight">
                  {featuredGame.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl font-medium line-clamp-3">
                  {featuredGame.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={`/game/${featuredGame.slug}`}
                    className="px-6 py-3 bg-gradient-to-r from-violet-500 to-indigo-500 hover:from-violet-400 hover:to-indigo-400 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-transform hover:scale-105 shadow-lg flex items-center gap-2"
                  >
                    <Gamepad2 className="w-4 h-4" />
                    <span>Play Now</span>
                  </Link>
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                    ★ {featuredGame.rating.toFixed(1)} / 5.0
                  </span>
                </div>
              </div>
              <div className="md:col-span-5">
                <Link href={`/game/${featuredGame.slug}`} className="block group overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                  <img
                    src={featuredGame.thumbnail}
                    alt={featuredGame.title}
                    className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* 7. Game Collections (Tabs) */}
        <section className="space-y-6 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-500" />
              <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                Curated Game Collections
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              {[
                { id: "brain", label: "Brain Training" },
                { id: "racing", label: "High-Speed Racing" },
                { id: "arcade", label: "Retro Arcade" },
                { id: "sports", label: "Sports Champions" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCollection(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg border transition-all ${
                    activeCollection === tab.id
                      ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
                      : "bg-white dark:bg-[#0c1020] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-500"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <GameGrid games={getCollectionGames()} />
        </section>

        {/* 8. Top Rated & Editor's Picks */}
        <section className="space-y-4 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 fill-current" />
              <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                Top Rated Community Favorites
              </h2>
            </div>
            <Link href="/games?sortBy=rating" className="text-xs font-bold text-indigo-600 dark:text-violet-400 hover:underline">
              View All Rated
            </Link>
          </div>
          <GameGrid games={topRatedGames} />
        </section>

        {/* 9. Why Choose EraOGames (Trust signals) */}
        <section className="bg-white dark:bg-[#0c1020] border border-slate-200 dark:border-slate-800/80 p-8 rounded-3xl shadow-sm text-left space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xl md:text-3xl font-display font-bold text-slate-900 dark:text-white">
              Why Gamers Choose EraOGames
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
              Built for speed, privacy, visual quality, and instant entertainment across every screen.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {[
              { title: "Zero Downloads", desc: "No installation, launchers, or updates required. Play directly in your browser.", icon: Zap },
              { title: "100% Free Games", desc: "Full access to our entire catalog with zero hidden fees or paywalls.", icon: ShieldCheck },
              { title: "Cross-Device Support", desc: "Seamless performance on PC, Mac, Chromebook, iOS, and Android devices.", icon: Globe },
              { title: "High-Fidelity WebGL", desc: "Experience smooth 60 FPS graphics and crisp visual canvas rendering.", icon: Sparkles },
            ].map((item, i) => {
              const ItemIcon = item.icon;
              return (
                <div key={i} className="p-5 border border-slate-150 dark:border-slate-800/80 bg-slate-50/50 dark:bg-[#090d16]/50 rounded-2xl space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-violet-950/40 text-indigo-600 dark:text-violet-400 flex items-center justify-center font-bold">
                    <ItemIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 10. Featured Articles & Guides (Blog Integration) */}
        <section className="space-y-4 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-500" />
              <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                Gaming Guides & Industry Articles
              </h2>
            </div>
            <Link href="/blog" className="text-xs font-bold text-indigo-600 dark:text-violet-400 hover:underline">
              Read All Articles
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group p-6 bg-white dark:bg-[#0c1020] border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-sm hover:border-indigo-500 dark:hover:border-violet-500 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <span className="px-2.5 py-1 bg-indigo-50 dark:bg-violet-950/50 text-indigo-600 dark:text-violet-400 text-[10px] font-bold uppercase rounded-full border border-indigo-100 dark:border-violet-800/50">
                    {post.category}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-violet-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 mt-4 flex items-center justify-between text-[10px] font-bold text-slate-400">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 11. FAQ Accordion Section */}
        <section className="bg-white dark:bg-[#0c1020] border border-slate-200 dark:border-slate-800/80 p-8 rounded-3xl shadow-sm text-left space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-4">
            <HelpCircle className="w-6 h-6 text-indigo-600 dark:text-violet-400" />
            <h2 className="text-lg md:text-xl font-display font-bold text-slate-900 dark:text-white uppercase tracking-wide">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {homepageFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="border border-slate-200 dark:border-slate-800/80 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-4 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 text-left hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-slate-50 dark:bg-[#090d16]/40 border-t border-slate-100 dark:border-slate-800/80 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
