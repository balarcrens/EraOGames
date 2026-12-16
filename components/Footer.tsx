"use client";

import { useState } from "react";
import Link from "next/link";
import { Share2 } from "lucide-react";

const linkGroups = [
  {
    title: "Explore",
    links: [
      { label: "All games", href: "/games" },
      { label: "Categories", href: "/category/all" },
      { label: "Popular games", href: "/games?sortBy=popular" },
      { label: "Gaming blog", href: "/blog" },
    ],
  },
  {
    title: "EraOGames",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
      { label: "Support", href: "/support" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Cookies", href: "/cookies" },
      { label: "Terms", href: "/terms" },
      { label: "DMCA", href: "/dmca" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Content policy", href: "/content-policy" },
      { label: "Editorial policy", href: "/editorial-policy" },
      { label: "Game listing information", href: "/how-we-review-games" },
    ],
  },
];

export default function Footer() {
  const [shareMessage, setShareMessage] = useState("");

  const copySiteLink = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/`);
      setShareMessage("Website link copied.");
    } catch {
      setShareMessage("Couldn’t copy the link. Copy it from your browser’s address bar.");
    }
  };

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-[#080b12]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex rounded-sm text-lg font-bold tracking-tight text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 dark:text-white"
            >
              EraOGames
            </Link>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Browse free online games by category and play in your browser. Game experiences are provided by their respective publishers.
            </p>
            <button
              type="button"
              onClick={copySiteLink}
              className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
              aria-label="Copy EraOGames website link"
            >
              <Share2 aria-hidden="true" className="h-4 w-4" />
              Share this site
            </button>
            <p className="mt-2 min-h-5 text-sm text-slate-600 dark:text-slate-400" role="status" aria-live="polite">
              {shareMessage}
            </p>
          </div>

          {linkGroups.map((group) => (
            <nav key={group.title} aria-label={`${group.title} links`}>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-600 transition-colors hover:text-indigo-600 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-slate-200 py-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} EraOGames</p>
          <p>Free online games to play in your browser.</p>
        </div>
      </div>
    </footer>
  );
}
