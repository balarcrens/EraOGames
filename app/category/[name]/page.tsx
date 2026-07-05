import { notFound } from "next/navigation";
import Link from "next/link";
import GameGrid from "@/components/GameGrid";
import { games, categories } from "@/data/games";
import {
  HomeIcon,
  GridIcon,
  ChevronRightIcon,
  GamepadIcon,
  ActionIcon,
  RacingIcon,
  PuzzleIcon,
  AdventureIcon,
  MultiplayerIcon,
  SportsIcon,
  ArcadeIcon,
} from "@/components/Icons";
import type { GameCategory } from "@/types";

const catPageIconMap: Record<GameCategory, React.FC<{ className?: string }>> = {
  Action: ActionIcon,
  Racing: RacingIcon,
  Puzzle: PuzzleIcon,
  Adventure: AdventureIcon,
  Multiplayer: MultiplayerIcon,
  Sports: SportsIcon,
  Arcade: ArcadeIcon,
};

const catPageColorMap: Record<string, string> = {
  Action: "text-red-500 dark:text-red-400",
  Racing: "text-orange-500 dark:text-orange-400",
  Puzzle: "text-blue-500 dark:text-blue-400",
  Adventure: "text-emerald-500 dark:text-emerald-400",
  Multiplayer: "text-violet-500 dark:text-violet-400",
  Sports: "text-indigo-500 dark:text-indigo-400",
  Arcade: "text-pink-500 dark:text-pink-400",
};

const categoryGuides: Record<string, { title: string; description: string; sections: { title: string; text: string }[] }> = {
  Action: {
    title: "Action Games Curation & Play Guide",
    description: "Action games test your fast reflexes, coordination, and tactical thinking. At EraOGames, we curate the highest-quality action cabinets so you can jump straight into the challenge without downloads.",
    sections: [
      { title: "The Appeal of Modern Action Browser Games", text: "Action games have evolved from simple 8-bit shooters into rich, physics-based WebGL environments. Today, players can enjoy complex collision detection, responsive aiming vectors, and advanced level progression right in a browser tab. The instant accessibility makes it perfect for quick reflex training sessions." },
      { title: "Key Strategies to Win Action Games", text: "1. Calibrate Controls: Take a few seconds to test key layouts (arrows vs WASD). 2. Position Aiming: Keep your cursor slightly ahead of your targets. 3. Pace merges: In tower defense games, stack resources rather than merging instantly to maintain overall damage output." },
      { title: "Top Recommended Action Titles", text: "We highly recommend starting with 'Turret Defend Apocalypse' for an intense blend of strategy and defense mechanics, or trying out action shooter layouts to test your reflex speed." }
    ]
  },
  Racing: {
    title: "Racing & Drifting Games Guide",
    description: "Experience the thrill of high-octane speeds and precise steering drift control. Our racing selection highlights physics-based driving games built for speed run enthusiasts.",
    sections: [
      { title: "Mastering Drifting Mechanics in HTML5", text: "Browser racing titles rely heavily on momentum conservation. Understanding when to release the acceleration and tap the spacebar (handbrake) allows you to glide through corners smoothly without hitting side barriers." },
      { title: "Speed Run Tips & Tricks", text: "1. Memorize Track Layouts: Cornering timing is everything. 2. Tap Nitro Wisely: Apply speed boosts on straight stretches rather than curves. 3. Reset vehicle: Use key resets quickly if you collide to maintain your time trial records." },
      { title: "Top Rated Driving Games", text: "Start your engine with 'Street Mayhem Driver' to test your reflex limits through busy neon streets and check out our drift collections." }
    ]
  },
  Puzzle: {
    title: "Puzzle & Cognitive Strategy Guide",
    description: "Puzzle games exercise spatial logic, pattern recognition, and tactical foresight. Perfect for players who prefer methodical problem-solving over raw reflexes.",
    sections: [
      { title: "Cognitive Benefits of Logic Puzzles", text: "Studies indicate that regular engagement with pattern matching and sliding logic puzzles improves spatial reasoning and flexible planning. These lightweight brain workouts stimulate memory formation in short, fun intervals." },
      { title: "Solving Advanced Level Configuration", text: "1. Work Backwards: Visualize the solved state. 2. Do not rush: With no active timer in games like Off the Hook, take your time to calculate rotational results. 3. Look for anchors: Identify pieces that are fixed in position." },
      { title: "Must-Play Puzzle Selections", text: "Try 'Off the Hook: Ring Puzzle' for satisfying physics rotation tasks, or 'Number Slide' to test your numeric grid arrangement speeds." }
    ]
  },
  Adventure: {
    title: "Adventure & Exploration Guides",
    description: "Embark on endless runner courses, quest journeys, and responsive platform challenges. Our adventure segment brings clean, thematic visual exploration to your browser.",
    sections: [
      { title: "The Mechanics of HTML5 Infinite Adventures", text: "Modern runner adventures use procedural platform generation, creating endless variety in obstacle patterns. Surviving relies on understanding jumps, slide heights, and hitboxes." },
      { title: "Exploration Strategy Guidelines", text: "1. Stay Central: Keep your character positioned in the center lanes to react to left/right shifts. 2. Jump early: Visual lag is minimized on EraOGames, but jumping slightly before obstacle borders is always safer." },
      { title: "Featured Adventure Pick", text: "Run as far as you can in 'Momentum', a visual masterpiece featuring evolving doodle worlds and smooth responsiveness." }
    ]
  },
  Multiplayer: {
    title: "Multiplayer & Social Arena Strategy",
    description: "Compete or collaborate with friends in real-time browser matches. Our multiplayer hub highlights active lobby systems with zero latency setups.",
    sections: [
      { title: "Winning in Shared Arena Matchups", text: "Coordinating with teammates or predicting opponent coordinates is essential. Ensure your internet connection is stable and close unnecessary background tabs to optimize latency." },
      { title: "Lobby Etiquette & Competitive Pro Tips", text: "1. Guard Spawn Areas: Keep track of player spawn points. 2. Adapt Layouts: Customize keys if the game allows. 3. Cooperate: Team-based multiplayer games reward structured defense over lone attacks." }
    ]
  },
  Sports: {
    title: "Sports Games Curation & Tactics",
    description: "From basketball shooting to soccer matches, sports games test timing, force vectors, and tactical placement.",
    sections: [
      { title: "Physics-Based Vector Calculation", text: "Sports games on EraOGames utilize simulated gravity and projectile math. Mastering the trajectory line and shooting angles is critical to consistent scoring." },
      { title: "Winning Milestones & Guidelines", text: "1. Match Power Meter: Avoid maximum force unless shooting from a distance. 2. Play Defense: Block opponent paths to trigger counter-attacks. 3. Practice angles: Try standard angles to find sweet spots." }
    ]
  },
  Arcade: {
    title: "Classic Arcade Cabinets Curation",
    description: "Relive the golden era of arcade machines with simple, addictive concepts that are easy to learn but hard to master.",
    sections: [
      { title: "Why Classic Arcade Concepts Endure", text: "Arcade games focus on high-fidelity visual loops, simple controls, and progressive score chasing. They provide immediate satisfaction and are highly optimized for responsiveness." },
      { title: "Arcade Score Optimization Guidelines", text: "1. Keep focus: Avoid looking at the score board while playing. 2. Learn patterns: Most classic arcade spawns have predictable rhythm intervals. 3. Practice reflexes." }
    ]
  },
  all: {
    title: "Ultimate Browser Gaming Portal Guides",
    description: "Welcome to EraOGames! Explore our massive collection of free online games, featuring classic retro titles, puzzle challenges, racing physics, and social multiplayer halls.",
    sections: [
      { title: "Why Play Browser Games on EraOGames?", text: "We believe gaming should be frictionless. We veto aggressive ads, eliminate downloads, and verify each game cabinet for cross-platform responsiveness. Your bookmarks and progress follow you anywhere using secure local storage." },
      { title: "Tips for an Optimal Gaming Setup", text: "For the best high-fidelity visual experience: 1. Keep your browser updated (Chrome or Firefox recommended). 2. Closing extra tabs improves WebGL processing. 3. Expand the game cabinet to fullscreen for detailed viewing." }
    ]
  }
};

export function generateStaticParams() {
  const names = categories.map((c) => c.name.toLowerCase());
  return [...names, "all"].map((name) => ({ name }));
}

export function generateMetadata({ params }: { params: { name: string } }) {
  const cat = categories.find((c) => c.name.toLowerCase() === params.name);
  if (!cat && params.name !== "all") return { title: "Category Not Found - EraOGames" };
  const name = cat ? cat.name : "All";
  return {
    title: `${name} Games - Play Free Online | EraOGames`,
    description: `Browse and play the best free ${name.toLowerCase()} games on EraOGames. Find classic OG era games and trending HTML5 instant titles.`,
    alternates: {
      canonical: `/category/${params.name.toLowerCase()}/`,
    },
  };
}

export default function CategoryPage({ params }: { params: { name: string } }) {
  const isAll = params.name === "all";
  const category = categories.find((c) => c.name.toLowerCase() === params.name);

  if (!isAll && !category) notFound();

  const catGames = isAll
    ? games
    : games.filter((g) => g.category.toLowerCase() === params.name);

  const currentName = isAll ? "All Games" : category!.name;
  const Icon = isAll ? null : catPageIconMap[currentName as GameCategory];
  const colorClass = isAll ? "text-slate-800 dark:text-white" : catPageColorMap[currentName] || "text-slate-800 dark:text-white";

  const guide = categoryGuides[isAll ? "all" : currentName] || categoryGuides["all"];

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 text-slate-800 dark:text-gray-100 font-sans">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs md:text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium">
        <Link href="/" className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
          <HomeIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Home</span>
        </Link>
        <ChevronRightIcon className="w-3 h-3 text-slate-400 dark:text-slate-500" />
        <Link href="/games" className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
          <GridIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Games</span>
        </Link>
        <ChevronRightIcon className="w-3 h-3 text-slate-400 dark:text-slate-500" />
        <span className="text-slate-500 dark:text-slate-400 font-semibold">{currentName}</span>
      </div>

      <div className="animate-fade-in-up relative mb-8">
        <div className="flex items-center gap-3.5 mb-2">
          {!isAll && Icon && (
            <div className="w-11 h-11 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 shadow-sm flex items-center justify-center rounded-2xl"
            >
              <Icon className={`w-5 h-5 ${colorClass}`} />
            </div>
          )}
          {isAll && (
            <div className="w-11 h-11 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 shadow-sm flex items-center justify-center rounded-2xl"
            >
              <GamepadIcon className="w-5 h-5 text-indigo-500" />
            </div>
          )}
          <div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-800 dark:text-white tracking-wide">
              {isAll ? "All Games" : `${currentName} Games`}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mt-0.5">
              <span className="text-slate-800 dark:text-white font-bold">{catGames.length}</span> games active
            </p>
          </div>
        </div>
      </div>

      <div className="animate-fade-in-up animate-delay-100 flex flex-wrap gap-2.5 mb-8">
        <Link
          href="/category/all"
          className={isAll ? "chip-active" : "chip-default"}
        >
          All
        </Link>
        {categories.map((cat) => {
          const CatIcon = catPageIconMap[cat.name as GameCategory];
          const isActive = cat.name.toLowerCase() === params.name;
          return (
            <Link
              key={cat.name}
              href={`/category/${cat.name.toLowerCase()}`}
              className={isActive ? "chip-active flex items-center gap-1.5" : "chip-default flex items-center gap-1.5"}
            >
              {CatIcon && <CatIcon className="w-3.5 h-3.5" />}
              {cat.name}
            </Link>
          );
        })}
      </div>

      {catGames.length > 0 ? (
        <GameGrid games={catGames} />
      ) : (
        <div className="text-center py-20 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 rounded-2xl">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center mx-auto mb-4 rounded-full"
          >
            <GamepadIcon className="w-8 h-8 text-slate-400 dark:text-slate-500" />
          </div>
          <h2 className="text-lg font-display font-bold text-slate-800 dark:text-white mb-1">No games found</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Check back soon for new games in this category.</p>
        </div>
      )}

      {/* Editorial Guide Section */}
      <section className="mt-16 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-premium text-left">
        <h2 className="text-xl md:text-2xl font-display font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-100 dark:border-slate-800/85 pb-3 uppercase tracking-wide">
          {guide.title}
        </h2>
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-405 font-medium leading-relaxed mb-6">
          {guide.description}
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guide.sections.map((sect, idx) => (
            <div key={idx} className="space-y-2 p-5 bg-slate-50 dark:bg-[#0c1020]/25 border border-slate-150 dark:border-slate-800/60 rounded-xl">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-5 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/30 flex items-center justify-center rounded-md text-indigo-650 dark:text-indigo-400 text-xs font-mono">
                  {idx + 1}
                </span>
                <span>{sect.title}</span>
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-550 dark:text-slate-400 font-medium">
                {sect.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
