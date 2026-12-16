import Link from "next/link";
import { Shield, Home, FileText, Gamepad2, Megaphone, Cookie, Mail, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | EraOGames",
  description: "See what browser storage EraOGames uses and how third-party games, analytics, and advertising may process information.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 md:py-16 text-slate-600 dark:text-slate-400 font-sans">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-8 font-semibold">
        <Link 
          href="/" 
          className="flex items-center gap-1 hover:text-indigo-600 transition-colors"
          aria-label="Back to EraOGames Home page"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </Link>
        <span>/</span>
        <span className="text-slate-500 dark:text-slate-400 font-bold">Privacy Policy</span>
      </div>

      {/* Header */}
      <div className="text-center mb-12 relative">
        <div className="absolute inset-0 -top-8 w-24 h-24 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-2xl mx-auto pointer-events-none" />
        <div className="w-14 h-14 bg-indigo-50 dark:bg-[#121824] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-center mx-auto mb-4 text-indigo-500 rounded-2xl"
        >
          <Shield className="w-7 h-7 animate-pulse" />
        </div>
        <h1 className="text-3xl md:text-5xl font-display font-bold relative inline-block text-slate-800 dark:text-white tracking-wide">
          Privacy Policy
          <span className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" />
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-5 font-bold uppercase tracking-widest">
          Last updated: December 16, 2026
        </p>
      </div>

      {/* Policy Content - Structured in Premium Modular Panels */}
      <div className="space-y-6">
        {/* Intro */}
        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium leading-relaxed text-sm md:text-base text-slate-500 dark:text-slate-400 font-medium">
          EraOGames does not require an account to browse games. This site uses browser storage for features such as your theme, favorites, recently played games, and private game notes. Third-party game providers, analytics services, and advertising partners may process information when their content or scripts load.
        </div>

        {/* Section 1 */}
        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium space-y-4 hover:-translate-y-0.5 transition-transform duration-200">
          <h2 className="text-lg md:text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <FileText className="w-5 h-5 text-indigo-500 shrink-0" />
            <span>1. Information We Collect</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
            When third-party games, analytics, or advertisements load, their providers may receive technical information such as your IP address, browser and device details, and interactions with their content. Their processing is governed by their own privacy policies. EraOGames also stores the preferences described in our <Link href="/cookies" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">Cookies Policy</Link> in your browser.
          </p>
          <ul className="list-none pl-1 space-y-3">
            {[
              { title: "Third-party services", desc: "Embedded games, Google analytics and advertising scripts may process technical data and activity when they load." },
              { title: "Browser storage", desc: "Theme, favorites, recently played games, and game notes are saved locally in your browser." },
              { title: "Contact requests", desc: "If you choose to email us, your email provider handles the message you send." }
            ].map((item, idx) => (
              <li key={idx} className="flex gap-3 text-sm leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <span className="font-medium text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-300 font-semibold">{item.title}:</strong> {item.desc}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 2 */}
        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium space-y-4 hover:-translate-y-0.5 transition-transform duration-200">
          <h2 className="text-lg md:text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <Gamepad2 className="w-5 h-5 text-violet-500 shrink-0" />
            <span>2. Third-Party Game Providers</span>
          </h2>
          <p className="text-sm leading-relaxed font-medium text-slate-500 dark:text-slate-400">
            Games are hosted by third-party providers. Opening a game loads their content, which may use cookies or similar technologies and process technical data under the provider&apos;s own privacy policy.
          </p>
          <p className="text-sm leading-relaxed bg-slate-50 dark:bg-slate-900/40 p-4 border-l-4 border-violet-500 rounded-r-xl font-medium text-slate-500 dark:text-slate-400">
            Check the provider&apos;s privacy information before playing if you have questions about its data practices.
          </p>
        </div>

        {/* Section 3 */}
        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium space-y-4 hover:-translate-y-0.5 transition-transform duration-200">
          <h2 className="text-lg md:text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <Megaphone className="w-5 h-5 text-amber-500 shrink-0" />
            <span>3. Advertising Services</span>
          </h2>
          <p className="text-sm leading-relaxed font-medium text-slate-500 dark:text-slate-400">
            EraOGames loads Google advertising code and Adsterra advertising scripts, including a social bar and an ad script on game pages. These third parties may use cookies or similar technologies and may process device or usage information to provide, measure, or protect their advertising services. Their data practices are described in their own policies.
          </p>
          <p className="text-sm leading-relaxed font-medium text-slate-500 dark:text-slate-400">
            You can manage advertising personalization through the{" "}
            <a 
              href="https://adssettings.google.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
              aria-label="Visit Google Ads settings to customize details"
            >
              Google Ads Settings
            </a>{" "}
            page. You can also manage cookies and site data in your browser settings. These controls may not prevent all ads from appearing. For additional information about interest-based advertising, visit{" "}
            <a 
              href="https://aboutads.info" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
              aria-label="Visit AboutAds info to opt out of advertising cookies"
            >
              aboutads.info
            </a>.
          </p>
        </div>

        {/* Section 4 */}
        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium space-y-4 hover:-translate-y-0.5 transition-transform duration-200">
          <h2 className="text-lg md:text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <Cookie className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>4. Cookies Policy link</span>
          </h2>
          <p className="text-sm leading-relaxed font-medium text-slate-500 dark:text-slate-400">
            EraOGames uses browser local storage for site preferences and does not use it to store passwords or payment details. Third-party games and advertising services may use cookies or similar technologies. Read our <Link href="/cookies" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline" aria-label="Navigate to read the cookies policy page">Cookies Policy</Link> for details.
          </p>
        </div>

        {/* Section 5 */}
        <div className="bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-800 p-6 md:p-8 rounded-2xl shadow-premium space-y-4 hover:-translate-y-0.5 transition-transform duration-200">
          <h2 className="text-lg md:text-xl font-display font-bold text-slate-800 dark:text-white flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800/80">
            <Mail className="w-5 h-5 text-pink-500 shrink-0" />
            <span>5. Contact & Support Info</span>
          </h2>
          <p className="text-sm leading-relaxed font-medium text-slate-500 dark:text-slate-400">
            If you have questions, please reach out to us at <a href="mailto:support@eraogames.com" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline" aria-label="Mail directly to support inbox">support@eraogames.com</a> or use our <Link href="/contact" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline" aria-label="Navigate to write support team a note">Contact Us</Link> page.
          </p>
        </div>
      </div>
    </div>
  );
}
