import Link from "next/link";
import { Gamepad2, Star, Home } from "lucide-react";

export const metadata = {
  title: "About EraOGames | Free Online Browser Games",
  description: "Learn how EraOGames helps players browse free online games and open third-party games in their browser.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 text-slate-700 dark:text-slate-400 font-sans">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-8 font-medium">
        <Link href="/" className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
        <span>/</span>
        <span className="text-slate-500 dark:text-slate-400 font-semibold">About Us</span>
      </div>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-display font-bold relative inline-block text-slate-800 dark:text-white tracking-wide">
          About EraOGames
          <span className="absolute -bottom-1.5 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" />
        </h1>
        <p className="text-base text-slate-500 dark:text-slate-400 mt-4 max-w-lg mx-auto font-medium">
          A simple way to discover games you can open in your browser.
        </p>
      </div>

      {/* Main Content Sections */}
      <div className="space-y-10">
        {/* Story Section */}
        <section
          className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 shadow-premium p-6 md:p-8 rounded-2xl"
        >
          <h2 className="text-xl md:text-2xl font-display font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-indigo-500 fill-current" />
            <span>Our Gaming Vision</span>
          </h2>
          <p className="text-sm md:text-base leading-relaxed mb-4">
            EraOGames is a browser-based games directory. It helps players browse titles by category and open games without installing a separate launcher. Game files are hosted by third-party providers, so availability, controls, and game features can vary by title.
          </p>
          <p className="text-sm md:text-base leading-relaxed">
            The catalogue includes puzzle, action, arcade, adventure, racing, sports, and multiplayer games. Favorites and recently played titles are saved in your browser so you can return to them on the same device.
          </p>
        </section>

        {/* Highlight sticky notes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Instant Play",
              desc: "Zero downloads, zero installations. Just click and play in your browser instantly.",
              color: "border-slate-200 dark:border-slate-800",
            },
            {
              title: "Made for Browsing",
              desc: "Browse the catalogue, search for a title, or explore games by category.",
              color: "border-slate-200 dark:border-slate-800",
            },
            {
              title: "Third-Party Games",
              desc: "Games are hosted by their publishers and may have different controls, requirements, and availability.",
              color: "border-slate-200 dark:border-slate-800",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`bg-white dark:bg-[#121824] p-5 border ${item.color} rounded-2xl shadow-premium`}
            >
              <h3 className="font-display font-bold text-base md:text-lg mb-2 text-slate-800 dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <section
          className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 shadow-premium p-6 md:p-8 rounded-2xl"
        >
          <h2 className="text-xl md:text-2xl font-display font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-violet-500" />
            <span>How to Get Help</span>
          </h2>
          <p className="text-sm leading-relaxed">
            If a game does not load or you have a question about the site, visit our <Link href="/support" className="text-indigo-600 dark:text-indigo-400 hover:underline">Support page</Link> or <Link href="/contact" className="text-indigo-600 dark:text-indigo-400 hover:underline">contact us</Link>. For issues inside a game, the publisher may be able to provide more specific help.
          </p>
        </section>

        {/* Call to Action */}
        <div className="text-center py-6">
          <Link href="/games" className="sketch-btn px-8 py-3.5 group hover:shadow-lg inline-flex items-center gap-2">
            <Gamepad2 className="w-5 h-5" />
            <span>Let&apos;s Play Some Games!</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
