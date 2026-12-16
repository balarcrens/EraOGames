import { notFound } from "next/navigation";
import Link from "next/link";
import GameGrid from "@/components/GameGrid";
import AdsterraBanner from "@/components/AdsterraBanner";
import { games, categories } from "@/data/games";
import { CATEGORY_DETAILS } from "@/data/categoryContentData";
import {
  Home,
  ChevronRight,
  Gamepad2,
  Swords,
  Car,
  Brain,
  Compass,
  Users,
  Trophy,
  Gamepad,
  HelpCircle,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Info
} from "lucide-react";
import type { GameCategory } from "@/types";

const catPageIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Action: Swords,
  Racing: Car,
  Puzzle: Brain,
  Adventure: Compass,
  Multiplayer: Users,
  Sports: Trophy,
  Arcade: Gamepad,
};

const catPageColorMap: Record<string, string> = {
  Action: "text-red-500 bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800/40",
  Racing: "text-orange-500 bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800/40",
  Puzzle: "text-blue-500 bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800/40",
  Adventure: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/40",
  Multiplayer: "text-violet-500 bg-violet-50 dark:bg-violet-950/30 border-violet-200 dark:border-violet-800/40",
  Sports: "text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/40",
  Arcade: "text-pink-500 bg-pink-50 dark:bg-pink-950/30 border-pink-200 dark:border-pink-800/40",
};

export function generateStaticParams() {
  const names = categories.map((c) => c.name.toLowerCase());
  return [...names, "all"].map((name) => ({ name }));
}

export function generateMetadata({ params }: { params: { name: string } }) {
  const isAll = params.name === "all";
  const cat = categories.find((c) => c.name.toLowerCase() === params.name);

  if (!isAll && !cat) return { title: "Category Not Found - EraOGames" };

  const name = isAll ? "All" : cat!.name;
  const content = CATEGORY_DETAILS[params.name] || CATEGORY_DETAILS["all"]!;

  return {
    title: `${name} Games - Play Free Online | EraOGames`,
    description: content.heroText,
    alternates: {
      canonical: `/category/${params.name.toLowerCase()}/`,
    },
    openGraph: {
      title: `${name} Games - EraOGames`,
      description: content.heroText,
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
  const Icon = isAll ? Gamepad2 : catPageIconMap[currentName] || Gamepad2;
  const colorClass = isAll
    ? "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/40"
    : catPageColorMap[currentName] || "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800/40";

  const details = CATEGORY_DETAILS[params.name] || CATEGORY_DETAILS["all"]!;

  // Schema for Breadcrumbs
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://eraogames.vercel.app/" },
      { "@type": "ListItem", "position": 2, "name": "Categories", "item": "https://eraogames.vercel.app/category/all/" },
      { "@type": "ListItem", "position": 3, "name": currentName, "item": `https://eraogames.vercel.app/category/${params.name}/` },
    ],
  };

  // Schema for FAQ
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": details.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": { "@type": "Answer", "text": faq.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 font-sans text-slate-800 dark:text-slate-100">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs md:text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium">
          <Link href="/" className="flex items-center gap-1 hover:text-indigo-600 dark:hover:text-violet-400 transition-colors">
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Home</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <Link href="/category/all" className="hover:text-indigo-600 dark:hover:text-violet-400 transition-colors">
            Categories
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-400 dark:text-slate-600" />
          <span className="text-slate-700 dark:text-slate-200 font-semibold">{currentName}</span>
        </nav>

        {/* Hero Banner Header */}
        <div className="relative mb-8 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex items-start gap-4">
              <div className={`w-14 h-14 border shadow-sm flex items-center justify-center rounded-2xl shrink-0 ${colorClass}`}>
                <Icon className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl md:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
                  {isAll ? "All Online Games" : `${currentName} Games`}
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm font-medium mt-1 max-w-2xl">
                  {details.heroText}
                </p>
              </div>
            </div>
            <div className="px-4 py-2 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 self-start sm:self-center shrink-0 shadow-sm">
              <span className="text-indigo-600 dark:text-violet-400 text-sm font-extrabold">{catGames.length}</span> titles active
            </div>
          </div>
        </div>

        <AdsterraBanner size="300x250" className="mb-8" />

        {/* Category Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href="/category/all"
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              isAll
                ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
                : "bg-white dark:bg-[#121824] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-500"
            }`}
          >
            All Games
          </Link>
          {categories.map((cat) => {
            const CatIcon = catPageIconMap[cat.name] || Gamepad2;
            const isActive = cat.name.toLowerCase() === params.name;
            return (
              <Link
                key={cat.name}
                href={`/category/${cat.name.toLowerCase()}`}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  isActive
                    ? "bg-indigo-600 text-white border-indigo-700 shadow-sm"
                    : "bg-white dark:bg-[#121824] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-500"
                }`}
              >
                <CatIcon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Games Grid */}
        {catGames.length > 0 ? (
          <div className="mb-16">
            <GameGrid games={catGames} />
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 rounded-2xl mb-16">
            <Gamepad2 className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">No games found</h2>
            <p className="text-sm text-slate-500">Check back soon for new additions in this category.</p>
          </div>
        )}

        {/* 600+ Words Original Category Editorial Guide & Strategy Section */}
        <section className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-10 rounded-2xl shadow-sm text-left space-y-8">
          <div className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
            <h2 className="text-xl md:text-2xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-indigo-600 dark:text-violet-400" />
              <span>{details.title}</span>
            </h2>
          </div>

          {/* 3-Paragraph Overview */}
          <div className="space-y-4 text-sm md:text-base text-slate-650 dark:text-slate-300 font-medium leading-relaxed">
            {details.overview.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Genre Benefits Cards */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>What to Expect from {currentName} Games</span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {details.genreBenefits.map((b, i) => (
                <div key={i} className="p-4 bg-slate-50 dark:bg-[#0c1020]/40 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-2">
                  <h4 className="text-sm font-bold text-indigo-600 dark:text-violet-400">{b.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How to Choose & Pro Tips */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <Info className="w-4 h-4 text-indigo-500" />
                <span>How to Choose the Right Game</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-650 dark:text-slate-300 font-medium">
                {details.howToChoose.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Pro Gaming Tips for {currentName}</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-650 dark:text-slate-300 font-medium">
                {details.proTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Category FAQ Accordion */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-violet-400" />
              <span>Category Frequently Asked Questions</span>
            </h3>
            <div className="space-y-3">
              {details.faqs.map((faq, i) => (
                <div key={i} className="p-4 border border-slate-200 dark:border-slate-800/80 rounded-xl bg-slate-50 dark:bg-[#0c1020]/20 space-y-1">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{faq.q}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
