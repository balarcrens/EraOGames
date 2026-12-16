import Link from "next/link";
import { FileText, Home, Shield, Star, Heart, BookOpen } from "lucide-react";

export const metadata = {
  title: "Editorial Policy | EraOGames",
  description: "Learn how EraOGames presents third-party game listings, handles corrections, and distinguishes advertising from game information.",
  alternates: {
    canonical: "/editorial-policy/",
  },
};

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 md:py-16 text-slate-600 dark:text-slate-400 font-sans">
      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-8 font-semibold">
        <Link href="/" className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
        <span>/</span>
        <span className="text-slate-500 dark:text-slate-400 font-bold">Editorial Policy</span>
      </div>

      <div className="text-center mb-12 relative">
        <div className="absolute inset-0 -top-8 w-24 h-24 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-2xl mx-auto pointer-events-none" />
        <div className="w-14 h-14 bg-indigo-50 dark:bg-[#121824] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-center mx-auto mb-4 text-indigo-500 rounded-2xl">
          <BookOpen className="w-7 h-7" />
        </div>
        <h1 className="text-3xl md:text-5xl font-display font-bold relative inline-block text-slate-800 dark:text-white tracking-wide">
          Editorial Policy
          <span className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" />
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-5 font-bold uppercase tracking-widest">
          Last updated: December 16, 2026
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium leading-relaxed text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium">
          Game listings use catalogue information and descriptions supplied with the game data. They are not hands-on reviews, and details such as controls, availability, and features can change at the publisher&apos;s discretion.
        </div>

        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium space-y-4 hover:-translate-y-0.5 transition-transform duration-200">
          <h2 className="text-lg md:text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <Star className="w-5 h-5 text-indigo-500 shrink-0" />
            <span>1. Our Content Standards</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
            We aim to make the source and limits of our content clear:
          </p>
          <ul className="list-none pl-1 space-y-3">
            {[
              { title: "Source", desc: "Game descriptions and metadata may come from third-party catalogues or publishers." },
              { title: "No hands-on claim", desc: "A listing does not mean EraOGames has tested or independently reviewed that game." },
              { title: "Corrections", desc: "Contact us with the page URL and details if a listing is inaccurate or no longer works." },
              { title: "Advertising", desc: "Advertisements and sponsored links are separate from game information and are labeled." }
            ].map((item, idx) => (
              <li key={idx} className="flex gap-3 text-sm leading-relaxed">
                <span className="text-indigo-500 font-bold mt-0.5">•</span>
                <span className="font-medium text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-300 font-semibold">{item.title}:</strong> {item.desc}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium space-y-4 hover:-translate-y-0.5 transition-transform duration-200">
          <h2 className="text-lg md:text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <Heart className="w-5 h-5 text-red-500 shrink-0" />
            <span>2. Game Curation Process</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
            The catalogue is organized using the information available with each game listing. We do not claim that every title has been individually tested.
          </p>
          <ul className="list-none pl-1 space-y-3">
            {[
              { title: "Availability", desc: "A game can stop working if its publisher changes or removes the hosted version." },
              { title: "Categories", desc: "Listings are grouped by their supplied genre or tags to help players browse." },
              { title: "External content", desc: "Games load from their providers and may have separate content, controls, or advertising." },
              { title: "Player reports", desc: "We can review reports about broken or inappropriate listings through the Contact page." }
            ].map((item, idx) => (
              <li key={idx} className="flex gap-3 text-sm leading-relaxed">
                <span className="text-red-500 font-bold mt-0.5">•</span>
                <span className="font-medium text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-300 font-semibold">{item.title}:</strong> {item.desc}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium space-y-4 hover:-translate-y-0.5 transition-transform duration-200">
          <h2 className="text-lg md:text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <Shield className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>3. Corrections and Updates</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
            We are committed to correcting errors promptly. If you identify an inaccuracy in our content, please contact us at support@eraogames.com. We will review the issue and update the content as necessary. All significant corrections will be noted at the bottom of the relevant page.
          </p>
        </div>

        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium space-y-4 hover:-translate-y-0.5 transition-transform duration-200">
          <h2 className="text-lg md:text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <FileText className="w-5 h-5 text-violet-500 shrink-0" />
            <span>4. Advertising and Sponsorship</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
            EraOGames loads Google and Adsterra advertising scripts. A sponsored link on a game page is labeled. Advertising is separate from the catalogue information; third-party ad providers control the ads they serve.
          </p>
        </div>

        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium space-y-4 hover:-translate-y-0.5 transition-transform duration-200">
          <h2 className="text-lg md:text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <BookOpen className="w-5 h-5 text-cyan-500 shrink-0" />
            <span>5. User Contributions</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
            Favorites and notes saved on a game page are stored in the visitor&apos;s browser and are not shared with other players. Ratings and play counts shown in listings are catalogue data, not ratings submitted through EraOGames.
          </p>
        </div>
      </div>
    </div>
  );
}
