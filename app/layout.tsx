import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdsterraBanner from "@/components/AdsterraBanner";

export const metadata: Metadata = {
  title: "EraOGames | Free Online Games to Play in Your Browser",
  description:
    "Browse free online games and play in your browser. Discover puzzle, action, racing, arcade, adventure, sports and multiplayer games without installing anything.",
  keywords: [
    "EraOGames",
    "free online games",
    "play games online",
    "free browser games",
    "online games no download",
    "online puzzle games",
    "online racing games",
    "free arcade games",
    "free action games",
    "free adventure games",
    "free sports games",
    "free multiplayer games",
  ],
  metadataBase: new URL("https://eraogames.vercel.app"),
  openGraph: {
    title: "EraOGames | Free Online Games to Play in Your Browser",
    description:
      "Browse free online games and play in your browser. Discover puzzle, action, racing, arcade, adventure, sports and multiplayer games without installing anything.",
    url: "https://eraogames.vercel.app/",
    siteName: "EraOGames",
    images: [
      {
        url: "/ogimage.jpg",
        width: 1200,
        height: 630,
        alt: "EraOGames — free online browser games",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EraOGames | Free Online Browser Games",
    description:
      "Browse free puzzle, action, racing and arcade games and play in your browser.",
    images: ["/ogimage.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "t9pzP0GXj476u1sX0nbYPBOzg6DBHjaIdiVMJHtBa_w",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "EraOGames",
    "url": "https://eraogames.vercel.app",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://eraogames.vercel.app/games?search={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "EraOGames",
    "url": "https://eraogames.vercel.app",
    "description": "A directory of free online games that can be played in a web browser.",
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "support@eraogames.com",
      "contactType": "customer support"
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Rajdhani:wght@600;700&display=swap" rel="stylesheet" />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-K5QVMGRJ');`,
          }}
        />
        {/* End Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (_) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Google tag (gtag.js) */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-DD9LZKTX7H"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DD9LZKTX7H');
          `}
        </Script>
        {/* End Google tag */}
      </head>
      <body className="min-h-screen flex flex-col text-[#0f172a] dark:text-[#f3f4f6] transition-colors duration-300" suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K5QVMGRJ"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Navbar />
        <a
          href="#main-content"
          className="sr-only z-[60] rounded-md bg-white px-4 py-2 text-slate-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <div className="site-content-with-ads flex-1">
          <aside className="site-ad-rail" aria-label="Advertisement">
            <div className="site-ad-rail-sticky">
              <AdsterraBanner size="160x600" />
            </div>
          </aside>
          <main id="main-content" className="min-w-0 pt-16 md:pt-20">{children}</main>
          <aside className="site-ad-rail" aria-label="Advertisement">
            <div className="site-ad-rail-sticky">
              <AdsterraBanner size="160x600" />
            </div>
          </aside>
        </div>
        <AdsterraBanner size="responsive" className="my-6" />
        <Footer />
        <Script
          id="adsterra-social-bar"
          src="https://bauval.org/14/289297ab7400eda85b9a4d4e2ee30f9c"
          data-cfasync="false"
          strategy="lazyOnload"
        />
        <Script
          id="adsterra-popunder"
          src="https://abscloud.org/1/6ff77b1bc334d70d3abe793b302c5fe6"
          data-cfasync="false"
          strategy="afterInteractive"
        />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2183588307448884"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
