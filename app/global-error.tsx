"use client";

import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#05070c] text-slate-800 dark:text-slate-100 font-sans p-4">
        <div className="max-w-md w-full bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-8 rounded-2xl text-center space-y-4 shadow-xl">
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white">Something went wrong!</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">An unexpected application error occurred. You can retry or return home.</p>
          <div className="flex gap-3 justify-center pt-2">
            <button
              onClick={() => reset()}
              className="px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Try Again</span>
            </button>
            <Link
              href="/"
              className="px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl flex items-center gap-1.5"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Go Home</span>
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
