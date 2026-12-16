import Link from "next/link";
import { ShieldAlert, FileText, CheckCircle2, Home } from "lucide-react";

export const metadata = {
  title: "Content & Safety Policy - EraOGames",
  description: "Learn how to report concerns about third-party games and advertising on EraOGames.",
  alternates: {
    canonical: "/content-policy/",
  },
};

export default function ContentPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 text-slate-700 dark:text-slate-300 font-sans text-left">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-8 font-medium">
        <Link href="/" className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
        <span>/</span>
        <span className="text-slate-600 dark:text-slate-200 font-semibold">Content & Safety Policy</span>
      </nav>

      <div className="text-center mb-12 space-y-3">
        <div className="w-14 h-14 bg-indigo-50 dark:bg-violet-950/40 border border-indigo-200 dark:border-violet-800/50 rounded-2xl flex items-center justify-center mx-auto text-indigo-600 dark:text-violet-400 shadow-sm">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h1 className="text-3xl md:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
          Content & Safety Policy
        </h1>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium">
          Game content and advertisements may come from third-party providers. This page explains how to report material that concerns you.
        </p>
      </div>

      <div className="space-y-8 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-10 rounded-2xl shadow-sm leading-relaxed text-sm md:text-base font-medium">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Core Content Principles</h2>
          <p className="text-slate-600 dark:text-slate-300">
            EraOGames lists games hosted by third parties. We do not claim that every game or advertisement has been individually reviewed, and we cannot guarantee that all external content is suitable for every audience.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">2. Prohibited Content</h2>
          <p className="text-slate-600 dark:text-slate-300">
            We do not want listings that promote:
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>Explicit adult content, pornography, or sexually suggestive material.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>Real-money gambling, sports betting, or deceptive pay-to-play schemes.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>Hate speech, harassment, discrimination, or promotion of illegal activities.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>Excessive graphic violence or real-world gore.</span>
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">3. Family & Child Protection</h2>
          <p className="text-slate-600 dark:text-slate-300">
            EraOGames does not assign age ratings or guarantee that games or third-party advertisements are appropriate for children. Parents and caregivers should review external content and supervise children. Third-party providers have their own data practices; see our <Link href="/privacy" className="text-indigo-600 dark:text-indigo-400 hover:underline">Privacy Policy</Link>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">4. Game Reporting & Takedowns</h2>
          <p className="text-slate-600 dark:text-slate-300">
            If a game or advertisement appears broken or inappropriate, send us the page URL and a brief description through our <Link href="/contact" className="text-indigo-600 dark:text-indigo-400 hover:underline">Contact page</Link>. We can review the listing and take appropriate action.
          </p>
        </section>
      </div>
    </div>
  );
}
