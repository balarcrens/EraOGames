import Link from "next/link";
import { HelpCircle, Home } from "lucide-react";

export const metadata = {
  title: "Central Help & FAQ Portal - EraOGames",
  description: "Find answers to general, technical, safety, and game submission questions about EraOGames.",
  alternates: {
    canonical: "/faq/",
  },
};

const FAQ_GROUPS = [
  {
    category: "General & Platform Questions",
    faqs: [
      { q: "What is EraOGames?", a: "EraOGames is a directory of browser games. Browse by category and open a game from its page; games are hosted by third-party providers." },
      { q: "Are games free to play?", a: "Games are available to open without a paid EraOGames subscription. The site and game providers may show ads, and some games may offer optional purchases." },
      { q: "Do I need to create an account to play?", a: "No account registration is required. Favorites and recently played games are stored in this browser." },
    ],
  },
  {
    category: "Technical & Device Compatibility",
    faqs: [
      { q: "What devices and browsers are supported?", a: "EraOGames is fully responsive and supports Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge, and modern mobile browsers across iOS and Android." },
      { q: "Why is a game running slowly or lagging?", a: "Lag is usually caused by outdated browser versions, heavy background downloading tabs, or low device memory. Try clicking the 'Reload Cabinet' button or closing extra tabs." },
      { q: "How is my game progress saved?", a: "Favorites and recently played games are stored in this browser. Progress inside a game depends on its provider; EraOGames cannot guarantee it will be saved." },
    ],
  },
  {
    category: "Safety, Privacy & Contact",
    faqs: [
      { q: "Is every game suitable for children?", a: "We cannot guarantee that every third-party game or advertisement is suitable for every age. Check the game and provider information, and supervise younger players." },
      { q: "Can I report a broken or inappropriate game?", a: "Yes. Send the game title and page URL through the Contact page so we can review the listing." },
    ],
  },
];

export default function FAQPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_GROUPS.flatMap((group) =>
      group.faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": { "@type": "Answer", "text": faq.a },
      }))
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 text-slate-700 dark:text-slate-300 font-sans text-left">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-8 font-medium">
          <Link href="/" className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-slate-600 dark:text-slate-200 font-semibold">FAQ Center</span>
        </nav>

        <div className="text-center mb-12 space-y-3">
          <div className="w-14 h-14 bg-indigo-50 dark:bg-violet-950/40 border border-indigo-200 dark:border-violet-800/50 rounded-2xl flex items-center justify-center mx-auto text-indigo-600 dark:text-violet-400 shadow-sm">
            <HelpCircle className="w-7 h-7" />
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Central FAQ & Knowledge Base
          </h1>
          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium">
            Find answers to common questions about playing games, technical support, device compatibility, and safety on EraOGames.
          </p>
        </div>

        <div className="space-y-8">
          {FAQ_GROUPS.map((group, gIdx) => (
            <section key={gIdx} className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800/80 p-6 md:p-8 rounded-2xl shadow-sm space-y-4">
              <h2 className="text-lg font-display font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800/80 pb-3">
                {group.category}
              </h2>
              <div className="space-y-3">
                {group.faqs.map((faq, fIdx) => (
                  <div key={fIdx} className="p-4 border border-slate-200 dark:border-slate-800/80 rounded-xl bg-slate-50 dark:bg-[#0c1020]/30 space-y-2">
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
