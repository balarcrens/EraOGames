import { notFound } from "next/navigation";
import { games } from "@/data/games";
import { generateRichGameContent, sanitizeText } from "@/data/gameContentGenerator";
import GameDetailClient from "./GameDetailClient";

export function generateStaticParams() {
  // Generate top 200 games at build time
  return games.slice(0, 200).map((game) => ({ slug: game.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const game = games.find((g) => g.slug === params.slug);
  if (!game) return { title: "Game Not Found - EraOGames" };

  const content = generateRichGameContent(game);
  const metaDesc = `${game.title} - Play free online in your browser. ${content.overview[0]} 100% free instant WebGL play on EraOGames.`;

  return {
    title: `${game.title} - Play Free Online Game | EraOGames`,
    description: metaDesc.slice(0, 160),
    alternates: {
      canonical: `/game/${game.slug}/`,
    },
    openGraph: {
      title: `${game.title} - Free Online Browser Game | EraOGames`,
      description: metaDesc.slice(0, 160),
      images: [{ url: game.thumbnail }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${game.title} - EraOGames`,
      description: metaDesc.slice(0, 160),
      images: [game.thumbnail],
    },
  };
}

export default function GameDetailPage({ params }: { params: { slug: string } }) {
  const game = games.find((g) => g.slug === params.slug);
  if (!game) notFound();

  const richContent = generateRichGameContent(game);

  const related = games.filter((g) => g.category === game.category && g.id !== game.id).slice(0, 18);
  const suggested = games.filter((g) => g.category !== game.category && g.id !== game.id).slice(0, 18);

  // SoftwareApplication / VideoGame Schema
  const gameSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": game.title,
    "description": richContent.overview[0],
    "image": game.thumbnail,
    "operatingSystem": "Any browser (Windows, macOS, Linux, iOS, Android)",
    "applicationCategory": "GameApplication",
    "genre": game.category,
    "author": {
      "@type": "Organization",
      "name": richContent.developer,
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": game.rating.toString(),
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": Math.max(10, Math.round(game.plays * 0.02)).toString(),
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
      "category": "Free",
    },
  };

  // FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": richContent.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a,
      },
    })),
  };

  // Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://eraogames.vercel.app/",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Games",
        "item": "https://eraogames.vercel.app/games/",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": game.category,
        "item": `https://eraogames.vercel.app/category/${game.category.toLowerCase()}/`,
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": game.title,
        "item": `https://eraogames.vercel.app/game/${game.slug}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gameSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GameDetailClient game={game} richContent={richContent} related={related} suggested={suggested} />
    </>
  );
}
