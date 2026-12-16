import Link from "next/link";
import { ShieldCheck, Star, Award, CheckCircle2, Home } from "lucide-react";

export const metadata = {
  title: "How Game Listings Work | EraOGames",
  description: "Learn what information appears on EraOGames game pages and what to know about third-party games, ratings, controls, and availability.",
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
          How Game Listings Work
        </h1>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium">
          Game pages use information available in the catalogue. They are not a guarantee of hands-on testing, age suitability, or performance on every device.
        </p>
      </div>

      <div className="space-y-10">
        <section className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600 dark:text-violet-400" />
            <span>Third-Party Game Providers</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-medium">
            Games are hosted by third-party providers and load from their websites. We do not develop or host the games, and a listing does not mean that EraOGames has tested every title. Availability, controls, content, and performance are determined by the provider and can change.
          </p>
        </section>

        {/* 5 Criteria Grid */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            What to Check Before Playing
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                num: "01",
                title: "Game information",
                desc: "Descriptions and tags come from available catalogue data and may not cover every game feature.",
              },
              {
                num: "02",
                title: "Controls",
                desc: "Controls vary by title. Check the game screen or its publisher information for instructions.",
              },
              {
                num: "03",
                title: "Ratings and play counts",
                desc: "Figures shown on game pages come from catalogue data; they are not ratings or votes collected by EraOGames.",
              },
              {
                num: "04",
                title: "Device compatibility",
                desc: "The site adapts to different screen sizes, but individual games may work differently across browsers and devices.",
              },
              {
                num: "05",
                title: "Age suitability",
                desc: "EraOGames does not assign age ratings. Third-party games and ads may not be suitable for every audience.",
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

        <section className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-400 fill-current" />
            <span>About Ratings</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Any rating displayed on a game page is supplied with catalogue data. It is not a score assigned by EraOGames or a summary of reviews submitted on this site.
          </p>
        </section>
      </div>
    </div>
  );
}
