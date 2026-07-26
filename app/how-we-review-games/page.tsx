import Link from "next/link";
import { ShieldCheck, Star, Award, CheckCircle2, Home } from "lucide-react";

export const metadata = {
  title: "How We Review Games - EraOGames Editorial Standards",
  description: "Learn about EraOGames' 5-point evaluation framework for testing, rating, and approving browser games for quality and safety.",
  alternates: {
    canonical: "/how-we-review-games/",
  },
};

export default function HowWeReviewGamesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 text-slate-700 dark:text-slate-300 font-sans text-left">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-8 font-medium">
        <Link href="/" className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
        <span>/</span>
        <span className="text-slate-600 dark:text-slate-200 font-semibold">How We Review Games</span>
      </nav>

      <div className="text-center mb-12 space-y-3">
        <div className="w-14 h-14 bg-indigo-50 dark:bg-violet-950/40 border border-indigo-200 dark:border-violet-800/50 rounded-2xl flex items-center justify-center mx-auto text-indigo-600 dark:text-violet-400 shadow-sm">
          <Award className="w-7 h-7" />
        </div>
        <h1 className="text-3xl md:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
          How We Review & Score Games
        </h1>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium">
          Our independent 5-point evaluation framework ensures that every title on EraOGames meets strict standards for quality, safety, and performance.
        </p>
      </div>

      <div className="space-y-10">
        <section className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600 dark:text-violet-400" />
            <span>Our Curatorial Guarantee</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-medium">
            At EraOGames, we do not automatically aggregate unverified game files. Every single game listed on our platform undergoes rigorous testing by our internal editorial team. We test game performance across multiple browsers, verify that controls respond cleanly on desktop and touchscreen devices, and ensure that content is appropriate for players worldwide.
          </p>
        </section>

        {/* 5 Criteria Grid */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            The 5 Pillars of Our Rating System
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                num: "01",
                title: "Gameplay Mechanics & Depth",
                desc: "We evaluate whether the core game loop is engaging, responsive, and balanced. Titles must offer clear objectives, satisfying progression, and fluid controls.",
              },
              {
                num: "02",
                title: "Browser Performance & Frame Rate",
                desc: "Games are benchmarked to maintain 60 FPS on standard integrated GPUs. We reject games with memory leaks, high latency, or heavy plugin requirements.",
              },
              {
                num: "03",
                title: "Visual & Audio Polish",
                desc: "We look for clean high-fidelity WebGL graphics, readable screen layouts, and crisp audio design that enhances gameplay without cluttering the screen.",
              },
              {
                num: "04",
                title: "Cross-Platform Accessibility",
                desc: "Titles must scale responsively across desktop monitors, laptops, iPad/Android tablets, and mobile phones with touch-friendly control options.",
              },
              {
                num: "05",
                title: "Safety & Family Suitability",
                desc: "We verify that games contain zero malicious code, zero aggressive ad pop-ups, and conform to family-safe content policies suitable for all ages.",
              },
            ].map((pillar, i) => (
              <div key={i} className="p-6 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 rounded-2xl shadow-sm space-y-2">
                <span className="text-xs font-mono font-bold text-indigo-600 dark:text-violet-400 uppercase tracking-widest">{pillar.num} Pillar</span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Rating Scale Breakdown */}
        <section className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-400 fill-current" />
            <span>Score Interpretation Scale</span>
          </h2>
          <div className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs sm:text-sm">
            {[
              { score: "4.5 - 5.0 Stars", label: "Masterpiece / Editor's Pick", desc: "Top-tier gameplay, flawless performance, exceptional replayability." },
              { score: "4.0 - 4.4 Stars", label: "Highly Recommended", desc: "Great mechanics, high fun factor, smooth browser experience." },
              { score: "3.5 - 3.9 Stars", label: "Solid Casual Pick", desc: "Enjoyable for quick sessions, standard genre gameplay." },
              { score: "Below 3.5 Stars", label: "Needs Improvement", desc: "Titles undergoing technical optimization or UI polish." },
            ].map((row, idx) => (
              <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-bold text-indigo-600 dark:text-violet-400 w-36 shrink-0">{row.score}</span>
                <span className="font-bold text-slate-800 dark:text-white w-48 shrink-0">{row.label}</span>
                <span className="text-slate-500 dark:text-slate-400 font-medium">{row.desc}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
