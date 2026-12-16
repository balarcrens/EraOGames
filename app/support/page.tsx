import Link from "next/link";
import { LifeBuoy, Mail, MessageSquare, AlertCircle, Home, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Support Portal & Help Center - EraOGames",
  description: "Get troubleshooting tips for browser games hosted by third parties or contact EraOGames.",
  alternates: {
    canonical: "/support/",
  },
};

export default function SupportPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 text-slate-700 dark:text-slate-300 font-sans text-left">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-8 font-medium">
        <Link href="/" className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
        <span>/</span>
        <span className="text-slate-600 dark:text-slate-200 font-semibold">Support Portal</span>
      </nav>

      <div className="text-center mb-12 space-y-3">
        <div className="w-14 h-14 bg-indigo-50 dark:bg-violet-950/40 border border-indigo-200 dark:border-violet-800/50 rounded-2xl flex items-center justify-center mx-auto text-indigo-600 dark:text-violet-400 shadow-sm">
          <LifeBuoy className="w-7 h-7" />
        </div>
        <h1 className="text-3xl md:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
          EraOGames Support Center
        </h1>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium">
          Try these basic checks if a game does not load. Game content is provided by third parties, so support and compatibility can vary.
        </p>
      </div>

      <div className="space-y-10">
        {/* Quick Troubleshooting Steps */}
        <section className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-indigo-600 dark:text-violet-400" />
            <span>Quick Game Performance Fixes</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-[#0c1020]/40 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-2">
              <span className="text-xs font-bold text-indigo-600 dark:text-violet-400 uppercase">Step 1: Reload Cabinet</span>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">Use the Reload button above the game frame to retry loading the embedded game.</p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-[#0c1020]/40 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-2">
              <span className="text-xs font-bold text-indigo-600 dark:text-violet-400 uppercase">Step 2: Clear Extra Tabs</span>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">Closing other tabs may free up memory, but game performance also depends on your device and the game provider.</p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-[#0c1020]/40 border border-slate-200 dark:border-slate-800/80 rounded-xl space-y-2">
              <span className="text-xs font-bold text-indigo-600 dark:text-violet-400 uppercase">Step 3: Update Browser</span>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">Update your browser and retry. Device and browser support depend on the individual game.</p>
            </div>
          </div>
        </section>

        {/* Support Direct Contact Box */}
        <section className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Still Need Assistance?</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
              Response times vary. For issues inside a game, the publisher may have more detailed support information.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shrink-0 flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Support Desk</span>
          </Link>
        </section>
      </div>
    </div>
  );
}
