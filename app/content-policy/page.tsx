import Link from "next/link";
import { ShieldAlert, FileText, CheckCircle2, Home } from "lucide-react";

export const metadata = {
  title: "Content & Safety Policy - EraOGames",
  description: "Learn about EraOGames' content safety policies, age suitability ratings, and editorial guidelines.",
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
          EraOGames is committed to providing a safe, respectful, and family-friendly web gaming environment.
        </p>
      </div>

      <div className="space-y-8 bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-10 rounded-2xl shadow-sm leading-relaxed text-sm md:text-base font-medium">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Core Content Principles</h2>
          <p className="text-slate-600 dark:text-slate-300">
            EraOGames hosts online browser games designed to be enjoyable, engaging, and accessible to users worldwide. We carefully vet all games before publishing to ensure they comply with our safety guidelines and relevant digital content laws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">2. Prohibited Content</h2>
          <p className="text-slate-600 dark:text-slate-300">
            We maintain zero tolerance for games or interactive elements that contain:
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
            We comply with COPPA (Children&apos;s Online Privacy Protection Act) standards. Our platform does not collect personal identifiers, emails, or location data from children. Games tagged as kid-friendly are specifically evaluated for simple controls and positive themes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">4. Game Reporting & Takedowns</h2>
          <p className="text-slate-600 dark:text-slate-300">
            If you encounter a game on EraOGames that you believe violates our Content & Safety Policy, please report it immediately using the &quot;Report Game&quot; button on the game page or contact our support team at <strong className="text-indigo-600 dark:text-violet-400">support@eraogames.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
