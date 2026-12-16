"use client";

import Link from "next/link";
import { categories, games } from "@/data/games";
import { ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
  const featuredGames = games.slice(0, 3);

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#080b12]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(99,102,241,0.12),transparent_42%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-5 text-sm font-semibold tracking-wide text-indigo-600 dark:text-indigo-300">
            A good game is never far away
          </p>
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            Free online games.
            <br />
            <span className="text-indigo-600 dark:text-indigo-400">Ready when you are.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
            Find your next puzzle, racing, or arcade favorite. Browse games in your browser without installing EraOGames software.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/games"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <Play aria-hidden="true" className="h-4 w-4 fill-current" />
              Browse games
            </Link>
            <Link
              href="/category/all"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900"
            >
              Explore categories
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
            {new Intl.NumberFormat("en-US").format(games.length)} games across {categories.length} categories
          </p>
        </div>

        <div role="group" aria-label="Featured games" className="grid grid-cols-3 gap-3 sm:gap-4">
          {featuredGames.map((game, index) => (
            <Link
              key={game.id}
              href={`/game/${game.slug}`}
              className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-slate-700 dark:bg-slate-900 ${
                index === 1 ? "mt-7 sm:mt-10" : index === 2 ? "mt-3 sm:mt-5" : ""
              }`}
              aria-label={`Play ${game.title}`}
            >
              <img
                src={game.thumbnail}
                alt=""
                width="480"
                height="360"
                className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                fetchPriority={index === 0 ? "high" : "auto"}
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-3 pb-3 pt-10 text-sm font-semibold text-white">
                {game.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
