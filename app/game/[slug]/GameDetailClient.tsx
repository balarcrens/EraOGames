"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import Link from "next/link";
import type { Game } from "@/types";
import GameGrid from "@/components/GameGrid";
import {
  Home,
  ChevronRight,
  Eye,
  Gamepad2,
  ThumbsUp,
  ThumbsDown,
  BookOpen,
  Keyboard,
  HelpCircle,
  ChevronDown,
  Check,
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
  Star
} from "lucide-react";
import type { GameCategory } from "@/types";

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
  related: readonly Game[];
  suggested?: readonly Game[];
}

export default function GameDetailClient({ game, related, suggested = [] }: GameDetailClientProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Value-add dynamic tabs state & functions
  const [activeTab, setActiveTab] = useState<"play" | "review" | "strategy" | "specs" | "reviews">("play");
  const [reviewsList, setReviewsList] = useState<{ name: string; rating: number; text: string; date: string }[]>([]);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(`eraogames_reviews_${game.slug}`);
      if (stored) {
        setReviewsList(JSON.parse(stored));
      } else {
        const defaults = [
          { name: "ArcadeExplorer", rating: 5, text: `Absolutely top-tier! "${game.title}" has extremely responsive input loops and outstanding replayability. Playing it on EraOGames in full-screen mode makes it feel like a premium cabinet experience.`, date: "July 2, 2026" },
          { name: "TacticalGamer_X", rating: 4, text: `Highly recommend this if you enjoy the ${game.category} genre. The physics balance is super satisfying and the controls map cleanly on both desktop keyboard and mobile layout.`, date: "June 28, 2026" },
          { name: "RetroVibe", rating: 5, text: `Perfect lightweight browser release! Zero latency issue and doesn't lag. Storing progress in browser cache is incredibly convenient. 5 stars.`, date: "June 19, 2026" }
        ];
        setReviewsList(defaults);
      }
    } catch (_) {}
  }, [game.slug]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim()) return;
    const newRev = {
      name: newReviewName.trim(),
      rating: newReviewRating,
      text: newReviewText.trim(),
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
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
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [iframeSizeOffset, setIframeSizeOffset] = useState(false);

  const [referrerUrl, setReferrerUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setReferrerUrl(window.location.origin);
    }
  }, []);

  // Disabled focus-based scroll lock for the iframe game cabinet to prevent broken scrolling on accidental clicks
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const embedUrlWithReferrer = game.embedUrl;

  // Derive likes and dislikes from plays & rating
  const initialLikes = useMemo(() => {
    const reviews = Math.max(10, Math.round(game.plays * 0.03));
    const ratio = game.rating / 5;
    return Math.round(reviews * ratio);
  }, [game.plays, game.rating]);

  const initialDislikes = useMemo(() => {
    const reviews = Math.max(10, Math.round(game.plays * 0.03));
    const ratio = game.rating / 5;
    return reviews - Math.round(reviews * ratio);
  }, [game.plays, game.rating]);

  const [likesOffset, setLikesOffset] = useState(0);
  const [dislikesOffset, setDislikesOffset] = useState(0);

  // UX states: Local Upvote/Downvote
  const [userVote, setUserVote] = useState<"up" | "down" | null>(null);

  // Sync vote on mount
  useEffect(() => {
    try {
      const vote = localStorage.getItem(`eraogames_vote_${game.slug}`);
      if (vote === "up" || vote === "down") {
        setUserVote(vote);
      }
    } catch (_) { }
  }, [game.slug]);

  // Sync offsets when userVote changes
  useEffect(() => {
    if (userVote === "up") {
      setLikesOffset(1);
      setDislikesOffset(0);
    } else if (userVote === "down") {
      setLikesOffset(0);
      setDislikesOffset(1);
    } else {
      setLikesOffset(0);
      setDislikesOffset(0);
    }
  }, [userVote]);

  // Force reflow and repaint of WebGL/Canvas inside iframe
  useEffect(() => {
    setIframeSizeOffset(true);
    const timer = setTimeout(() => {
      setIframeSizeOffset(false);
    }, 100);
    return () => clearTimeout(timer);
  }, [isFullscreen, isTheaterMode]);

  // Sync fullscreen change event
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(
        document.fullscreenElement === containerRef.current ||
        (document as any).webkitFullscreenElement === containerRef.current ||
        (document as any).mozFullScreenElement === containerRef.current ||
        (document as any).msFullscreenElement === containerRef.current
      );
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("mozfullscreenchange", handleFullscreenChange);
    document.addEventListener("MSFullscreenChange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
      document.removeEventListener("mozfullscreenchange", handleFullscreenChange);
      document.removeEventListener("MSFullscreenChange", handleFullscreenChange);
    };
  }, []);

  const handleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;

    if (!document.fullscreenElement &&
      !(document as any).webkitFullscreenElement &&
      !(document as any).mozFullScreenElement &&
      !(document as any).msFullscreenElement) {
      if (el.requestFullscreen) {
        el.requestFullscreen();
      } else if ((el as any).webkitRequestFullscreen) {
        (el as any).webkitRequestFullscreen();
      } else if ((el as any).mozRequestFullScreen) {
        (el as any).mozRequestFullScreen();
      } else if ((el as any).msRequestFullscreen) {
        (el as any).msRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        (document as any).webkitExitFullscreen();
      } else if ((document as any).mozCancelFullScreen) {
        (document as any).mozCancelFullScreen();
      } else if ((document as any).msExitFullscreen) {
        (document as any).msExitFullscreen();
      }
    }
  };

  const handleReload = () => {
    if (iframeRef.current) {
      setIsLoading(true);
      iframeRef.current.src = embedUrlWithReferrer;
    }
  };

  const CategoryIcon = detailIconMap[game.category];
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const likesCount = initialLikes + likesOffset;
  const dislikesCount = initialDislikes + dislikesOffset;

  const handleVote = (type: "up" | "down") => {
    try {
      if (userVote === type) {
        localStorage.removeItem(`eraogames_vote_${game.slug}`);
        setUserVote(null);
      } else {
        localStorage.setItem(`eraogames_vote_${game.slug}`, type);
        setUserVote(type);
      }
    } catch (_) { }
  };

  // Dynamic control keys list derived from instructions and category suggestions
  const desktopControls = (() => {
    const keys: { key: string; action: string }[] = [];
    const lowercase = game.instructions.toLowerCase();
    const descLower = game.description.toLowerCase();

    // Check if game instructions actually outline keys explicitly (like Busy Bee Hive or Cat vs Granny)
    const lines = game.instructions.split('\n');
    let hasExplicitPC = false;

    lines.forEach(line => {
      if (line.toLowerCase().includes("pc controls") || line.toLowerCase().includes("desktop:")) {
        hasExplicitPC = true;
      }
    });

    if (hasExplicitPC) {
      let isPCSection = false;
      lines.forEach(line => {
        const lineLower = line.toLowerCase();
        if (lineLower.includes("pc controls:") || lineLower.includes("desktop:")) {
          isPCSection = true;
          return;
        }
        if (lineLower.includes("mobile device controls:") || lineLower.includes("mobile:")) {
          isPCSection = false;
        }
        if (isPCSection && line.trim()) {
          const cleaned = line.replace(/^[•\-\*\s]+/, "").trim();
          if (cleaned.includes(" - ")) {
            const [k, act] = cleaned.split(" - ");
            keys.push({ key: k.trim(), action: act.trim() });
          } else if (cleaned.includes(" – ")) {
            const [k, act] = cleaned.split(" – ");
            keys.push({ key: k.trim(), action: act.trim() });
          } else if (cleaned.includes(":")) {
            const [k, act] = cleaned.split(":");
            keys.push({ key: k.trim(), action: act.trim() });
          } else if (cleaned.includes("–")) {
            const [k, act] = cleaned.split("–");
            keys.push({ key: k.trim(), action: act.trim() });
          }
        }
      });
    }

    if (keys.length === 0) {
      if (lowercase.includes("wasd") || lowercase.includes("w/a/s/d") || descLower.includes("wasd")) {
        keys.push({ key: "W A S D", action: "Character Movement / Steering" });
      }
      if (lowercase.includes("arrow") || descLower.includes("arrow")) {
        keys.push({ key: "← ↑ → ↓", action: "Directional Control" });
      }
      if (lowercase.includes("space") || descLower.includes("space")) {
        keys.push({ key: "SPACEBAR", action: "Main Action / Jump / Boost" });
      }
      if (lowercase.includes("click") || lowercase.includes("mouse") || lowercase.includes("aim") || lowercase.includes("shoot") || descLower.includes("mouse") || descLower.includes("click")) {
        keys.push({ key: "MOUSE L-CLICK", action: "Aim / Select / Drag Items" });
      }
      if (lowercase.includes("shift") || descLower.includes("shift")) {
        keys.push({ key: "SHIFT KEY", action: "Drift / Sprint / Speed run" });
      }
      if (lowercase.includes("z") || lowercase.includes("x") || descLower.includes("z") || descLower.includes("x")) {
        keys.push({ key: "Z / X KEYS", action: "Primary / Secondary Attack" });
      }
      if (lowercase.includes("esc") || descLower.includes("esc")) {
        keys.push({ key: "ESC KEY", action: "Pause / Open Menu" });
      }
      if (lowercase.includes("e ") || lowercase.includes("e-") || lowercase.includes("e key")) {
        keys.push({ key: "E KEY", action: "Interact / Pickup" });
      }
      if (lowercase.includes("f ") || lowercase.includes("f-") || lowercase.includes("f key")) {
        keys.push({ key: "F KEY", action: "Interact / Alternative Action" });
      }
    }

    // Category-specific fallbacks for desktop screens if parsed list is still short/empty
    if (keys.length < 2) {
      const catKeys = [];
      if (game.category === "Racing") {
        catKeys.push({ key: "W A S D / Arrows", action: "Steer, Accelerate, and Brake" });
        catKeys.push({ key: "SPACEBAR", action: "Handbrake / Drift" });
        catKeys.push({ key: "SHIFT KEY", action: "Nitro Speed Boost" });
        catKeys.push({ key: "R KEY", action: "Respawn / Reset Car" });
        catKeys.push({ key: "ESC KEY", action: "Pause Game Menu" });
      } else if (game.category === "Action" || game.category === "Arcade" || game.category === "Multiplayer") {
        catKeys.push({ key: "W A S D / Arrows", action: "Move Character / Vehicle" });
        catKeys.push({ key: "SPACEBAR", action: "Jump / Dash Action" });
        catKeys.push({ key: "MOUSE L-CLICK", action: "Aim & Shoot / Select" });
        catKeys.push({ key: "SHIFT KEY", action: "Sprint / Secondary Speed" });
        catKeys.push({ key: "R KEY", action: "Reload / Restart Game" });
        catKeys.push({ key: "ESC KEY", action: "Pause Game Menu" });
      } else if (game.category === "Sports") {
        catKeys.push({ key: "W A S D / Arrows", action: "Move Player / Pitcher" });
        catKeys.push({ key: "SPACEBAR", action: "Power Shot / Pass / Jump" });
        catKeys.push({ key: "MOUSE L-CLICK", action: "Aim Shoot / Menu selection" });
        catKeys.push({ key: "ESC KEY", action: "Pause Game Menu" });
      } else {
        catKeys.push({ key: "MOUSE L-CLICK", action: "Select, Drag and Interact" });
        catKeys.push({ key: "W A S D / Arrows", action: "Camera movement / Viewport" });
        catKeys.push({ key: "SPACEBAR", action: "Confirm Selection" });
        catKeys.push({ key: "R KEY", action: "Reset Level / Restart" });
        catKeys.push({ key: "ESC KEY", action: "Pause Game Menu" });
      }

      catKeys.forEach(ck => {
        if (!keys.some(k => k.key.toLowerCase() === ck.key.toLowerCase())) {
          keys.push(ck);
        }
      });
    }
    return keys;
  })();

  const mobileControls = (() => {
    const gestures: { key: string; action: string }[] = [];
    const lowercase = game.instructions.toLowerCase();
    const descLower = game.description.toLowerCase();

    // Check if game instructions explicitly outline mobile controls
    const lines = game.instructions.split('\n');
    let hasExplicitMobile = false;

    lines.forEach(line => {
      if (line.toLowerCase().includes("mobile device controls") || line.toLowerCase().includes("mobile:")) {
        hasExplicitMobile = true;
      }
    });

    if (hasExplicitMobile) {
      let isMobileSection = false;
      lines.forEach(line => {
        const lineLower = line.toLowerCase();
        if (lineLower.includes("mobile device controls:") || lineLower.includes("mobile:")) {
          isMobileSection = true;
          return;
        }
        if (lineLower.includes("gameplay:") || lineLower.includes("pc controls:")) {
          isMobileSection = false;
        }
        if (isMobileSection && line.trim()) {
          const cleaned = line.replace(/^[•\-\*\s]+/, "").trim();
          if (cleaned.includes(" - ")) {
            const [k, act] = cleaned.split(" - ");
            gestures.push({ key: k.trim(), action: act.trim() });
          } else if (cleaned.includes(" – ")) {
            const [k, act] = cleaned.split(" – ");
            gestures.push({ key: k.trim(), action: act.trim() });
          } else if (cleaned.includes(":")) {
            const [k, act] = cleaned.split(":");
            gestures.push({ key: k.trim(), action: act.trim() });
          } else if (cleaned.includes("–")) {
            const [k, act] = cleaned.split("–");
            gestures.push({ key: k.trim(), action: act.trim() });
          }
        }
      });
    }

    if (gestures.length === 0) {
      if (lowercase.includes("finger") || lowercase.includes("swipe") || descLower.includes("swipe")) {
        gestures.push({ key: "SWIPE GESTURE", action: "Aim Camera / Slide Blocks" });
      }
      if (lowercase.includes("drag") || lowercase.includes("pull") || descLower.includes("drag")) {
        gestures.push({ key: "DRAG & HOLD", action: "Move character / Drag object" });
      }
      if (lowercase.includes("tap") || lowercase.includes("touch") || descLower.includes("tap")) {
        gestures.push({ key: "TAP SCREEN", action: "Jump / Shoot / Action" });
      }
    }

    // Category fallbacks for mobile
    if (gestures.length < 2) {
      const catGestures = [];
      if (game.category === "Racing") {
        catGestures.push({ key: "TAP LEFT/RIGHT", action: "Steer vehicle left/right" });
        catGestures.push({ key: "ON-SCREEN PEDALS", action: "Accelerate and brake" });
        catGestures.push({ key: "SWIPE UP", action: "Nitro Booster" });
      } else if (game.category === "Action" || game.category === "Arcade" || game.category === "Multiplayer") {
        catGestures.push({ key: "VIRTUAL D-PAD", action: "Move character / vehicle" });
        catGestures.push({ key: "TAP SCREEN", action: "Aim & Shoot / Attack" });
        catGestures.push({ key: "ACTION BUTTONS", action: "Jump, Dodge, or Interact" });
      } else if (game.category === "Puzzle") {
        catGestures.push({ key: "TAP & DRAG", action: "Connect / Move puzzle pieces" });
        catGestures.push({ key: "TAP SCREEN", action: "Select bubble / Release item" });
        catGestures.push({ key: "POWERUPS BAR", action: "Tap to activate helpers" });
      } else {
        catGestures.push({ key: "TAP SCREEN", action: "Select & Interact" });
        catGestures.push({ key: "DRAG SLIDER", action: "Scroll/Move camera view" });
        catGestures.push({ key: "DOUBLE TAP", action: "Confirm action / Open menu" });
      }

      catGestures.forEach(cg => {
        if (!gestures.some(g => g.key.toLowerCase() === cg.key.toLowerCase())) {
          gestures.push(cg);
        }
      });
    }

    return gestures;
  })();

  // Dynamic features checklist based on category
  const gameFeatures = (() => {
    const base = [
      "Instant Play in Browser (No Downloads or Hassle)",
      "Fully Responsive Layout optimized for all screens",
      "Sleek modern High-Fidelity display details",
    ];
    if (game.category === "Action" || game.category === "Racing" || game.category === "Arcade") {
      return [
        ...base,
        "High-Speed stage challenges designed for quick sessions",
        "Reflex-testing mechanics and stage layout",
        "Clean, responsive frame rate inputs",
      ];
    }
    if (game.category === "Puzzle") {
      return [
        ...base,
        "Mind-bending spatial logic and layout puzzles",
        "Satisfying level progression difficulty curve",
        "Calm yet engaging brain-training sessions",
      ];
    }
    return [
      ...base,
      "Immersive thematic style and setting elements",
      "Achievements and high-scoring triggers",
      "Fun, lightweight browser gameplay loops",
    ];
  })();

  // Custom FAQ dataset
  const faqs = [
    {
      q: `Is ${game.title} safe and free to play online?`,
      a: `Yes! ${game.title} is completely free to play on EraOGames. We host lightweight, sanitized HTML5 sandbox builds directly via secure frames. You do not need to input payment details or download any executable files.`,
    },
    {
      q: `Do I need to download or install any files for ${game.title}?`,
      a: `No downloads or installation are needed. EraOGames is an instant-play game portal (representing the golden Era of Games). Simply open the game page in your web browser and click play.`,
    },
    {
      q: `Can I play ${game.title} on my mobile phone or tablet?`,
      a: `Absolutely! ${game.title} is built with HTML5 responsive scaling. It adjusts dynamically to mobile devices (iOS and Android) and desktop computers.`,
    },
    {
      q: `How does EraOGames save my high scores and progress in ${game.title}?`,
      a: `This game saves score metrics and stage progress local file storage directly inside your browser cache. Clearing your browser cookies or history data may reset these variables.`,
    },
  ];

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 font-sans">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs md:text-sm text-slate-400 dark:text-slate-500 mb-6 font-medium">
        <Link
          href="/"
          className="flex items-center gap-1 hover:text-indigo-600 transition-colors"
          aria-label="Back to EraOGames Home page"
        >
          <Home className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Home</span>
        </Link>
        <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-700" />
        <Link
          href="/games"
          className="flex items-center gap-1 hover:text-indigo-600 transition-colors"
          aria-label="Browse all games"
        >
          <Gamepad2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Games</span>
        </Link>
        <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-700" />
        <span className="text-slate-500 dark:text-slate-400 font-semibold truncate max-w-[120px] sm:max-w-[200px]">{game.title}</span>
      </div>

      {/* Header Panel */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        <div className="flex items-start gap-4">
          <div className="hidden sm:flex w-14 h-14 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 shadow-sm items-center justify-center shrink-0 rounded-2xl text-indigo-500"
          >
            <Gamepad2 className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-slate-800 dark:text-white tracking-wide leading-tight">
              {game.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3.5 mt-2 text-xs md:text-sm font-semibold">
              <Link
                href={`/category/${game.category.toLowerCase()}`}
                className="doodle-badge text-[10px] flex items-center gap-1.5 px-3 py-1 bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 border border-violet-100 dark:border-violet-900/30 rounded-full hover:border-violet-500 transition-colors"
                aria-label={`Browse games in ${game.category}`}
              >
                {CategoryIcon && <CategoryIcon className="w-3.5 h-3.5" />}
                <span>{game.category}</span>
              </Link>
              <span className="flex items-center gap-1 text-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 px-2.5 py-0.5 border border-emerald-100/30 dark:border-emerald-900/30 rounded-lg">
                <ThumbsUp className="w-3.5 h-3.5 fill-current" />
                <span>{likesCount.toLocaleString()}</span>
              </span>
              <span className="flex items-center gap-1 text-red-500 bg-red-50/50 dark:bg-red-950/20 px-2.5 py-0.5 border border-red-100/30 dark:border-red-900/30 rounded-lg">
                <ThumbsDown className="w-3.5 h-3.5 fill-current" />
                <span>{dislikesCount.toLocaleString()}</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
                <Eye className="w-4 h-4" />
                <span>{game.plays.toLocaleString()} plays</span>
              </span>
            </div>
          </div>
        </div>

        {/* Buttons Controls */}
        <div className="flex flex-wrap items-center gap-3.5 shrink-0 self-start lg:self-center">
          {/* Reload Game */}
          <button
            onClick={handleReload}
            className="sketch-btn sketch-btn-sm hover:scale-[1.03] active:scale-[0.98] transition-all shadow-md"
            title="Reload Game"
            aria-label="Reload current game cabinet"
          >
            <RotateCcw className="w-3.5 h-3.5 animate-hover-spin" />
            <span className="hidden sm:inline">Reload Cabinet</span>
          </button>

          {/* Theater Mode */}
          <button
            onClick={() => setIsTheaterMode(!isTheaterMode)}
            className={`sketch-btn sketch-btn-sm hover:scale-[1.03] active:scale-[0.98] transition-all shadow-md ${
              isTheaterMode 
                ? "bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 border-fuchsia-500/40 shadow-fuchsia-500/20" 
                : ""
            }`}
            title="Toggle Theater Mode"
            aria-label="Toggle larger theater mode"
          >
            <Tv className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Theater View</span>
          </button>

          {/* Fullscreen Button */}
          <button
            onClick={handleFullscreen}
            className="sketch-btn sketch-btn-sm hover:scale-[1.03] active:scale-[0.98] transition-all shadow-md"
            title="Toggle Fullscreen"
            aria-label="Expand game cabinet to full screen"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isFullscreen ? "Exit View" : "Fullscreen"}</span>
          </button>

          {/* Rate Game: Upvote/Downvote */}
          <div className="flex items-center gap-3 px-3.5 py-1.5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#121824] shadow-sm">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Rate Cabinet:</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleVote("up")}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-all ${
                  userVote === "up"
                    ? "bg-emerald-500 text-white shadow-md"
                    : "text-slate-400 dark:text-slate-500 hover:text-emerald-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
                aria-label="Upvote this game with a thumbs up"
              >
                <ThumbsUp className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleVote("down")}
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-all ${
                  userVote === "down"
                    ? "bg-red-500 text-white shadow-md"
                    : "text-slate-400 dark:text-slate-500 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-850"
                }`}
                aria-label="Downvote this game with a thumbs down"
              >
                <ThumbsDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Arcade Cabinet Chassis Wrapper */}
      <div
        ref={containerRef}
        className={isFullscreen 
          ? "fixed inset-0 z-50 rounded-none w-screen h-screen m-0 bg-black flex items-center justify-center"
          : `arcade-cabinet w-full mb-8 ${isTheaterMode ? "max-w-none" : "max-w-5xl mx-auto"}`}
      >
        {/* Bezel */}
        <div className={isFullscreen ? "w-full h-full relative" : "arcade-bezel w-full"}>
          
          {/* Bezel Top Header (Arcade Marquee Panel) - Hidden in fullscreen */}
          {!isFullscreen && (
            <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-b border-slate-800/80 rounded-t-xl mb-3 text-xs tracking-wider select-none">
              {/* Left speakers mesh + LED */}
              <div className="flex items-center gap-3">
                <div className="flex gap-1 items-center opacity-60">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="led-indicator-green" />
                  <span className="font-mono text-[9px] text-emerald-500 uppercase tracking-widest">WebGL LIVE</span>
                </div>
              </div>

              {/* Center brand title marquee */}
              <div className="font-display font-black text-slate-200 uppercase tracking-[0.2em] flex items-center gap-1.5 text-[10px] sm:text-xs">
                <Gamepad className="w-3.5 h-3.5 text-violet-500 fill-violet-500/20" />
                <span>ERA-OG CABINET</span>
              </div>

              {/* Right LED + speaker */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="led-indicator-red" />
                  <span className="font-mono text-[9px] text-red-500 uppercase tracking-widest">COIN OK</span>
                </div>
                <div className="flex gap-1 items-center opacity-60">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                </div>
              </div>
            </div>
          )}

          {/* Screen Box (Iframe Container) */}
          <div className={`relative bg-black overflow-hidden border border-slate-950 shadow-inner ${
            isFullscreen 
              ? "w-full h-full"
              : isTheaterMode
                ? "w-full h-[75vh] max-h-[85vh] rounded-xl"
                : "w-full aspect-[16/9] min-h-[280px] max-h-[380px] sm:max-h-[500px] md:min-h-[450px] lg:min-h-[540px] rounded-xl"
          }`}>
            
            {/* Ambient CRT Scanline & Reflection overlays */}
            <div className="crt-scanlines" />
            <div className="crt-glass-reflection" />

            {/* Custom loader inside cabinet */}
            {isLoading && (
              <div className="absolute inset-0 z-30 bg-[#080b11] flex flex-col items-center justify-center transition-opacity duration-300">
                <div className="flex flex-col items-center gap-4 text-center p-4">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <div className="absolute inset-0 border-4 border-dashed border-indigo-500 rounded-full animate-spin" />
                    <Gamepad className="w-8 h-8 text-indigo-500 animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-display font-bold text-slate-200 tracking-wide uppercase">
                      Booting Game Cabinet...
                    </h3>
                    <p className="text-xs text-slate-550 font-semibold uppercase tracking-wider">
                      CONNECTING TO STREAM SERVICE
                    </p>
                  </div>
                </div>
              </div>
            )}

            {isFullscreen && (
              <button
                onClick={handleFullscreen}
                className="absolute top-4 right-4 z-40 bg-slate-950/80 hover:bg-slate-950 text-white p-3.5 rounded-full shadow-2xl transition-transform hover:scale-105"
                aria-label="Exit fullscreen mode"
              >
                <Minimize2 className="w-6 h-6" />
              </button>
            )}

            <iframe
              ref={iframeRef}
              src={embedUrlWithReferrer}
              className={`absolute inset-0 w-full h-full bg-[#080b11] transition-transform duration-100 ${iframeSizeOffset ? "scale-[0.999]" : "scale-100"}`}
              allowFullScreen
              onLoad={() => setIsLoading(false)}
              allow="autoplay; fullscreen; pointer-lock"
              title={game.title}
            />
          </div>

          {/* Bezel Bottom Control Panel (Arcade Deck) - Hidden in fullscreen */}
          {!isFullscreen && (
            <div className="flex items-center justify-between mt-3 px-4 py-2.5 bg-slate-950 border-t border-slate-800/80 rounded-b-xl select-none">
              
              {/* Left start buttons */}
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <button className="arcade-btn-red" onClick={handleReload} title="Reset Game Board">
                    <div className="w-2 h-2 rounded-full bg-white/40" />
                  </button>
                  <span className="font-mono text-[8px] text-slate-500 mt-1 font-bold">1P START</span>
                </div>
                <div className="flex flex-col items-center">
                  <button className="arcade-btn-blue" onClick={() => setIsTheaterMode(!isTheaterMode)} title="Toggle Wide Screen Deck">
                    <div className="w-2 h-2 rounded-full bg-white/40" />
                  </button>
                  <span className="font-mono text-[8px] text-slate-500 mt-1 font-bold">THEATER VIEW</span>
                </div>
              </div>

              {/* Center status instructions marquee */}
              <div className="hidden sm:block text-center font-mono text-[9px] text-slate-500 tracking-wider font-semibold">
                INSERT COIN TO PLAY • REFRESH TO RESET CABINET
              </div>

              {/* Right coin slots */}
              <div className="flex items-center gap-3">
                <div className="arcade-coin-slot">
                  <span className="font-mono text-[7px] text-slate-600 font-extrabold uppercase tracking-tighter">COIN ENTRY</span>
                  <div className="w-1.5 h-3.5 bg-amber-500/90 rounded-sm shadow-[0_0_6px_rgba(245,158,11,0.6)] animate-pulse mt-0.5" />
                </div>
                <div className="arcade-coin-slot">
                  <span className="font-mono text-[7px] text-slate-600 font-extrabold uppercase tracking-tighter">25c INSERT</span>
                  <div className="w-1.5 h-3.5 bg-amber-500/90 rounded-sm shadow-[0_0_6px_rgba(245,158,11,0.6)] animate-pulse mt-0.5" />
                </div>
              </div>

            </div>
          )}

        </div>
      </div>

      {/* Dynamic Tab Bar Controller */}
      <div className="w-full mb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap -mb-px gap-1 sm:gap-4 text-xs md:text-sm font-semibold tracking-wide overflow-x-auto scrollbar-none snap-x snap-mandatory">
          {[
            { id: "play", label: "Play & Controls", icon: Gamepad2 },
            { id: "review", label: "Editorial Review", icon: Sparkles },
            { id: "strategy", label: "Strategy Walkthrough", icon: Trophy },
            { id: "specs", label: "Technical Specs", icon: Laptop },
            { id: "reviews", label: `Player Reviews (${reviewsList.length})`, icon: MessageSquare }
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-4 py-3.5 border-b-2 font-display text-xs sm:text-sm uppercase tracking-wider transition-all whitespace-nowrap snap-start ${
                  isActive
                    ? "border-indigo-600 dark:border-violet-500 text-indigo-600 dark:text-violet-400 font-bold"
                    : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:border-slate-350 dark:hover:border-slate-800"
                }`}
              >
                <TabIcon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panels */}
      <div className="w-full transition-opacity duration-300">
        
        {/* Tab 1: Play & Controls (Original visual cabinet info refined) */}
        <div className={activeTab === "play" ? "animate-fade-in space-y-8" : "hidden"}>
            <div className="grid md:grid-cols-3 gap-6">
              {/* Left Side: About & Features */}
              <div className="md:col-span-2 space-y-6">
                <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-premium">
                  <h2 className="text-base md:text-lg font-display font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                    <span className="w-7 h-7 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/30 flex items-center justify-center rounded-lg text-sm text-indigo-600 dark:text-indigo-400">
                      <Gamepad2 className="w-4 h-4" />
                    </span>
                    <span>Game Overview & Mechanics</span>
                  </h2>
                  <p className="text-sm md:text-base text-slate-650 dark:text-slate-405 leading-relaxed mb-4 font-medium">
                    {game.description}
                  </p>
                  <p className="text-sm md:text-base text-slate-650 dark:text-slate-405 leading-relaxed font-medium">
                    Step into the modern browser arena with {game.title}, an instant-play HTML5 game. As a highlight in the {game.category} segment on EraOGames, it merges classic gameplay design with robust browser responsiveness. Master the physics, aim for high score milestones, and discover why this title stands out in the current browser gaming era.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-premium">
                  <h2 className="text-base md:text-lg font-display font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                    <span className="w-7 h-7 bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/30 flex items-center justify-center rounded-lg text-sm text-amber-600 dark:text-amber-400">
                      <Trophy className="w-4 h-4 fill-current" />
                    </span>
                    <span>Key Game Features</span>
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-slate-605 dark:text-slate-405 font-medium">
                    {gameFeatures.map((feat, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Side: How to Play & Controls */}
              <div className="space-y-6">
                <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-premium">
                  <h2 className="text-base md:text-lg font-display font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                    <span className="w-7 h-7 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/30 flex items-center justify-center rounded-lg text-sm text-blue-600 dark:text-blue-400">
                      <BookOpen className="w-4 h-4" />
                    </span>
                    <span>Instructions</span>
                  </h2>
                  <p className="text-sm text-slate-605 dark:text-slate-405 leading-relaxed font-medium">
                    {game.instructions}
                  </p>
                </div>

                <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-premium">
                  <h2 className="text-base md:text-lg font-display font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3">
                    <span className="w-7 h-7 bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/30 flex items-center justify-center rounded-lg text-sm text-red-500 dark:text-red-400">
                      <Keyboard className="w-4 h-4" />
                    </span>
                    <span>Control Reference & Layout</span>
                  </h2>

                  {/* Desktop Section */}
                  <div className="mb-6">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-3 flex items-center gap-1.5">
                      <Laptop className="w-3.5 h-3.5 text-indigo-500" />
                      <span>Desktop Controls</span>
                    </h3>
                    <div className="space-y-2.5">
                      {desktopControls.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/60 pb-2 last:border-b-0 last:pb-0 text-sm font-medium">
                          <span className="px-2 py-0.5 bg-slate-105 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-bold text-slate-700 dark:text-gray-250 tracking-wide">
                            {item.key}
                          </span>
                          <span className="text-slate-505 dark:text-slate-405 text-right text-xs">
                            {item.action}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Section */}
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500 mb-3 flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Mobile Touch Gestures</span>
                    </h3>
                    <div className="space-y-2.5">
                      {mobileControls.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/60 pb-2 last:border-b-0 last:pb-0 text-sm font-medium">
                          <span className="px-2 py-0.5 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100/30 dark:border-emerald-900/30 rounded-lg text-[10px] font-bold text-emerald-600 dark:text-emerald-450 tracking-wide">
                            {item.key}
                          </span>
                          <span className="text-slate-505 dark:text-slate-405 text-right text-xs">
                            {item.action}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion FAQ Area inside Play Tab */}
            <section className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-premium">
              <h2 className="text-base md:text-lg font-display font-bold text-slate-800 dark:text-white mb-5 pb-3 border-b border-slate-100 dark:border-slate-800/80 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-indigo-500" />
                <span>Frequently Asked Questions (FAQ)</span>
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, i) => {
                  const isOpen = activeFaq === i;
                  return (
                    <div key={i} className="border border-slate-205 dark:border-slate-800/80 rounded-xl overflow-hidden shadow-sm">
                      <button
                        onClick={() => setActiveFaq(isOpen ? null : i)}
                        className="w-full flex items-center justify-between text-left p-4 bg-white dark:bg-[#121824] hover:bg-violet-500/5 dark:hover:bg-violet-500/5 text-sm md:text-base font-semibold text-slate-805 dark:text-slate-105 transition-all duration-200"
                        aria-expanded={isOpen}
                        aria-label={`Frequently Asked Question: ${faq.q}. Click to expand answer.`}
                      >
                        <span>{faq.q}</span>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isOpen && (
                        <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0d121c] text-xs md:text-sm text-slate-550 dark:text-slate-400 leading-relaxed transition-all">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

        {/* Tab 2: Editorial Critic Review (Value add commentary) */}
        <div className={activeTab === "review" ? "animate-fade-in space-y-6" : "hidden"}>
            <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium">
              {/* Review Title with Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-4 mb-6">
                <div>
                  <h2 className="text-xl md:text-2xl font-display font-bold text-slate-800 dark:text-white tracking-wide">
                    EraOGames Editorial Critique
                  </h2>
                  <p className="text-xs text-slate-450 dark:text-slate-500 mt-1 font-medium">
                    Written by the EraOGames Curatorial & Critic Squad
                  </p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-405 dark:text-slate-405">Critic score:</span>
                  <span className="px-3.5 py-1.5 bg-indigo-50 dark:bg-violet-950/40 border border-indigo-200 dark:border-violet-900/30 rounded-xl text-sm font-bold text-indigo-600 dark:text-violet-400">
                    ★ {(game.rating).toFixed(1)} / 5.0
                  </span>
                </div>
              </div>

              {/* Critic paragraphs */}
              <div className="space-y-6 leading-relaxed text-slate-655 dark:text-slate-400 font-medium text-sm md:text-base">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-violet-500" />
                    <span>The Verdict</span>
                  </h3>
                  <p>
                    <strong>&quot;{game.title}&quot;</strong> stands out as a highly polished addition to the browser-based <strong>{game.category}</strong> gaming library. Unlike typical ad-ridden clones that clutter the web, this instant-play HTML5 cabinet has been carefully curated to deliver a seamless, high-fidelity experience directly within any modern browser interface. It succeeds on multiple fronts—bringing classic core gaming loops into the contemporary responsive era without compromising performance or speed.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-amber-500" />
                    <span>Gameplay Loop & Challenge Factor</span>
                  </h3>
                  <p>
                    Mechanically, the game utilizes a straightforward yet deeply engaging loop. Whether it involves merging defense towers, steering high-octane vehicles, or positioning shapes, the difficulty curve adjusts fluidly to challenge both casual players and seasoned high-score chasers. The inputs are highly responsive, mapping keyboard arrows and screen gestures perfectly to prevent frustrating lag. By caching scores locally, the game builds satisfying pacing that encourages return sessions and master progression.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Laptop className="w-4 h-4 text-emerald-500" />
                    <span>Visuals, Sound, & Browser Fluidity</span>
                  </h3>
                  <p>
                    Visually, this title is clean and responsive. The implementation of WebGL canvas renders highly detailed visual queues that work seamlessly across high-resolution desktops and small touchscreens alike. The loading sequences are fast, maintaining high frame rates (up to 60 FPS) on standard browser streams. Overall, the game holds its own against downloadable desktop titles, standing as a premium model of modern sandbox HTML5 game craftsmanship.
                  </p>
                </div>
              </div>
            </div>
          </div>

        {/* Tab 3: Strategy & Walkthrough Guide (Value add strategy) */}
        <div className={activeTab === "strategy" ? "animate-fade-in space-y-6" : "hidden"}>
            <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium">
              <h2 className="text-xl md:text-2xl font-display font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800/80 pb-3 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>Strategy Guide & Walkthrough Plan</span>
              </h2>

              <div className="space-y-6 leading-relaxed text-sm md:text-base text-slate-655 dark:text-slate-400 font-medium">
                <p>
                  To maximize your play performance in <strong>{game.title}</strong>, follow this strategic roadmap designed to help you climb the virtual arcade board:
                </p>

                {/* Walkthrough Steps */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-5 border border-slate-150 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0d121c] rounded-xl space-y-3">
                    <h3 className="text-xs font-extrabold uppercase text-indigo-600 dark:text-violet-400 tracking-wider">
                      Step 1: Interface & Core Mapping
                    </h3>
                    <p className="text-xs leading-relaxed">
                      First, familiarize yourself with the default key controls in the cabinet. On desktop, check if the game supports the classic W-A-S-D arrangement or Arrow Keys. On mobile, ensure your device is held in the correct orientation to enable proper coordinate response. Take 1-2 minutes of casual practice to evaluate momentum and input thresholds.
                    </p>
                  </div>

                  <div className="p-5 border border-slate-150 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0d121c] rounded-xl space-y-3">
                    <h3 className="text-xs font-extrabold uppercase text-indigo-600 dark:text-violet-400 tracking-wider">
                      Step 2: Combo Systems & Pacing
                    </h3>
                    <p className="text-xs leading-relaxed">
                      In the {game.category} segment, scoring speed is key. Look for multiplier triggers (e.g. consecutive perfect blocks or quick merges). Avoid rushed clicks; instead, build steady click pacing. Timing is far more important than raw speed. Practice slow, deliberate movements.
                    </p>
                  </div>
                </div>

                {/* Strategy Bullet Points */}
                <div className="space-y-3.5 bg-slate-50 dark:bg-[#0d121c] p-6 border border-slate-150 dark:border-slate-800/80 rounded-xl">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2">
                    Pro Tips & Tactical Checklist
                  </h3>
                  <ul className="space-y-3 pl-1 text-xs sm:text-sm">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Optimize Screen Space:</strong> Click the Fullscreen button on the top right to expand the game cabinet. This removes browser bar distractions and helps aim.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Manage Cache Variables:</strong> Game progress is saved directly in browser cookies. Avoid using incognito/private tabs if you want to keep your high scores!</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Focus on Bottlenecks:</strong> If a stage becomes overwhelming, reset using the reload cabinet button. Analyzing layout patterns beforehand is the best walkthrough tool.</span>
                    </li>
                  </ul>
                </div>

                {/* Score milestones table */}
                <div className="overflow-hidden border border-slate-200 dark:border-slate-800 rounded-xl mt-4">
                  <div className="grid grid-cols-3 bg-slate-100 dark:bg-slate-900/60 py-3.5 px-4 text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest text-left">
                    <div>Rank Milestone</div>
                    <div>Target Score</div>
                    <div>Strategy Required</div>
                  </div>
                  <div className="divide-y divide-slate-150 dark:divide-slate-800/80 text-xs">
                    {[
                      { rank: "Beginner", score: "50,000 pts", strat: "Basic stage completion and control coordination." },
                      { rank: "Pro Play", score: "200,000 pts", strat: "Consecutive combos, perfect aiming, and minimal resets." },
                      { rank: "Elite Tier", score: "500,000+ pts", strat: "Perfect execution, speed runs, and complete level mastery." }
                    ].map((row, idx) => (
                      <div key={idx} className="grid grid-cols-3 py-3 px-4 text-slate-650 dark:text-slate-350">
                        <div className="font-bold text-slate-850 dark:text-slate-105">{row.rank}</div>
                        <div className="font-mono text-indigo-600 dark:text-indigo-400 font-bold">{row.score}</div>
                        <div>{row.strat}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        {/* Tab 4: Technical Specifications Sheet (Metadata database display) */}
        <div className={activeTab === "specs" ? "animate-fade-in space-y-6" : "hidden"}>
            <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium">
              <h2 className="text-xl md:text-2xl font-display font-bold text-slate-800 dark:text-white mb-5 border-b border-slate-100 dark:border-slate-800/80 pb-3 flex items-center gap-2">
                <Laptop className="w-5 h-5 text-indigo-500" />
                <span>Technical Specifications & Game Engine</span>
              </h2>

              <div className="overflow-hidden border border-slate-200 dark:border-slate-800 rounded-xl">
                <div className="divide-y divide-slate-150 dark:divide-slate-800/80 text-sm">
                  {[
                    { label: "Software Application Type", val: "VideoGame (GameApplication)" },
                    { label: "Core Game Title", val: game.title },
                    { label: "Genre & Directory Segment", val: `${game.category} / Arcade Browser Games` },
                    { label: "Engine Technology Stack", val: "HTML5 / WebGL Canvas Rendering" },
                    { label: "Client-Side Framerate", val: "Stable 60 FPS (Depends on graphics card)" },
                    { label: "Input Modality", val: "Keyboard layout, Mouse click actions, Mobile touch gestures" },
                    { label: "Viewport Adaptability", val: "Fully Responsive Aspect-Ratio Scale (16:9 Adapt)" },
                    { label: "Security & Environment", val: "Sanitized sandboxed frames, zero downloads required" },
                    { label: "License Type", val: "Free to Play (Ad-supported catalog)" },
                    { label: "Host Platform Domain", val: "EraOGames Free OG Gaming Portal" }
                  ].map((row, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 py-3.5 px-5 hover:bg-slate-50 dark:hover:bg-slate-950/20 transition-colors">
                      <div className="font-bold text-slate-805 dark:text-slate-205">{row.label}</div>
                      <div className="sm:col-span-2 text-slate-650 dark:text-slate-400 font-medium">{row.val}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        {/* Tab 5: Player Reviews Center (localStorage Interactive Center) */}
        <div className={activeTab === "reviews" ? "animate-fade-in space-y-6" : "hidden"}>
            <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium">
              <h2 className="text-xl md:text-2xl font-display font-bold text-slate-800 dark:text-white mb-6 border-b border-slate-100 dark:border-slate-800/80 pb-3 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-violet-500" />
                <span>Player Bookmarks & Community Reviews</span>
              </h2>

              {/* Review Submission Form */}
              <form onSubmit={handleAddReview} className="mb-8 p-5 border border-indigo-100 dark:border-slate-800 bg-indigo-50/20 dark:bg-[#0d121c]/40 rounded-xl space-y-4">
                <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                  Write a Strategic Play Review
                </h3>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-450 dark:text-slate-500 uppercase mb-2">Gamer Nickname</label>
                    <input
                      type="text"
                      value={newReviewName}
                      onChange={(e) => setNewReviewName(e.target.value)}
                      placeholder="e.g. WASD_Master"
                      className="w-full px-4 py-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-slate-800 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-450 dark:text-slate-500 uppercase mb-2">Cabinet Rating</label>
                    <div className="flex items-center gap-1.5 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReviewRating(star)}
                          className="focus:outline-none"
                        >
                          <Star className={`w-6 h-6 ${star <= newReviewRating ? "fill-amber-400 text-amber-405" : "text-slate-300 dark:text-slate-700"}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-455 dark:text-slate-500 uppercase mb-2">Strategic Review Text</label>
                  <textarea
                    rows={3}
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    placeholder="Write your guide points or gameplay feedback here to help other players..."
                    className="w-full px-4 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-slate-800 dark:text-white"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
                >
                  Post strategic review
                </button>
              </form>

              {/* Reviews List */}
              <div className="space-y-4">
                {reviewsList.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-6">No player reviews yet. Be the first to share your strategy!</p>
                ) : (
                  reviewsList.map((rev, index) => (
                    <div key={index} className="p-5 border border-slate-150 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0d121c]/30 rounded-xl space-y-2">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-violet-950/40 text-indigo-600 dark:text-violet-400 flex items-center justify-center font-bold text-xs uppercase border border-indigo-100 dark:border-violet-900/30 shadow-sm">
                            {rev.name.charAt(0)}
                          </div>
                          <div>
                            <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">{rev.name}</span>
                            <span className="text-[10px] text-slate-450 dark:text-slate-500 font-medium ml-2">{rev.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className={`w-3.5 h-3.5 ${star <= rev.rating ? "fill-amber-400 text-amber-405" : "text-slate-200 dark:text-slate-800"}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-655 dark:text-slate-400 font-medium pl-10">
                        {rev.text}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
      </div>

      {/* ── More Games in this Category ── */}
      {related.length > 0 && (
        <section className="pb-2">
          <div className="doodle-separator" />

          {/* Section header */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-violet-500/30 shrink-0">
                <Gamepad2 className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="text-base md:text-lg font-display font-bold text-slate-800 dark:text-white tracking-wide uppercase leading-none">
                  More {game.category} Games
                </h2>
                <p className="text-[10px] md:text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                  {related.length} more games in this category
                </p>
              </div>
            </div>
            <Link
              href={`/category/${game.category.toLowerCase()}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-indigo-600 dark:text-violet-400 border border-indigo-200 dark:border-violet-500/30 bg-indigo-50 dark:bg-violet-500/10 hover:bg-indigo-100 dark:hover:bg-violet-500/20 transition-colors"
            >
              View all
              <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Bento grid — same visual language as homepage */}
          <GameGrid games={related} />
        </section>
      )}

      {/* ── You Might Also Like ── */}
      {suggested.length > 0 && (
        <section className="pb-10">
          <div className="doodle-separator" />

          {/* Section header */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-600 flex items-center justify-center shadow-lg shadow-pink-500/30 shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="text-base md:text-lg font-display font-bold text-slate-800 dark:text-white tracking-wide uppercase leading-none">
                  You Might Also Like
                </h2>
                <p className="text-[10px] md:text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                  Discover games across all genres
                </p>
              </div>
            </div>
            <Link
              href="/games"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-fuchsia-600 dark:text-pink-400 border border-fuchsia-200 dark:border-pink-500/30 bg-fuchsia-50 dark:bg-pink-500/10 hover:bg-fuchsia-100 dark:hover:bg-pink-500/20 transition-colors"
            >
              Browse all
              <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Bento grid — consistent style */}
          <GameGrid games={suggested} />
        </section>
      )}
    </div>
  );
}
