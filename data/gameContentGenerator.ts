import type { Game } from "@/types";

export interface GeneratedGameContent {
  sanitizedDescription: string;
  developer: string;
  releaseYear: string;
  technology: string;
  suitableAge: string;
  difficulty: string;
  avgPlayTime: string;
  overview: string[];
  howToPlay: string[];
  objectives: string[];
  features: string[];
  winningStrategies: { step: string; title: string; desc: string }[];
  beginnerTips: string[];
  advancedTips: string[];
  commonMistakes: string[];
  pros: string[];
  cons: string[];
  interestingFacts: string[];
  whyYouWillLoveIt: string;
  whoShouldPlay: string;
  faqs: { q: string; a: string }[];
  desktopControls: { key: string; action: string }[];
  mobileControls: { key: string; action: string }[];
}

export function sanitizeText(text: string): string {
  if (!text) return "";
  return text
    .replace(/<a\b[^>]*>(.*?)<\/a>/gi, "")
    .replace(/https?:\/\/[^\s]+/gi, "")
    .replace(/Web Dev\s*/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function generateRichGameContent(game: Game): GeneratedGameContent {
  const description = sanitizeText(game.description);
  const instructions = sanitizeText(game.instructions);
  const gameName = game.title;
  const category = game.category.toLowerCase();

  return {
    sanitizedDescription: description,
    developer: "Not provided",
    releaseYear: "Not provided",
    technology: "Browser game hosted by a third-party provider",
    suitableAge: "Not rated by EraOGames",
    difficulty: "Not assessed",
    avgPlayTime: "Varies by player",
    overview: [
      description ||
        `${game.title} is listed in the ${game.category} category. Open the game to see its publisher-provided content.`,
    ],
    howToPlay: [
      instructions || "Check the game screen for its controls and instructions.",
    ],
    objectives: [],
    features: (game.tags || []).map((tag) =>
      tag.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
    ),
    winningStrategies: [],
    beginnerTips: [],
    advancedTips: [],
    commonMistakes: [],
    pros: [],
    cons: [],
    interestingFacts: [],
    whyYouWillLoveIt:
      description || `Try this ${category} game and decide if it is for you.`,
    whoShouldPlay: `Players looking for a ${category} game.`,
    faqs: [
      {
        q: `How do I play ${gameName}?`,
        a: instructions || "Open the game and check its on-screen instructions for controls.",
      },
      {
        q: `Do I need to download ${gameName}?`,
        a: "You can open the game from this page in your browser. The game itself is hosted by a third-party provider and needs an internet connection.",
      },
      {
        q: `Does ${gameName} save my progress?`,
        a: "Progress saving depends on the game provider. EraOGames saves your favorites and recently played list in this browser.",
      },
      {
        q: `Is ${gameName} free to play?`,
        a: "The game is available to open without a paid EraOGames subscription. The game provider may show its own ads or offer optional purchases.",
      },
    ],
    desktopControls: [],
    mobileControls: [],
  };
}
