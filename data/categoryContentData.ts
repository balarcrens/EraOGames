import type { GameCategory } from "@/types";

export interface CategoryContent {
  title: string;
  heroText: string;
  overview: string[];
  genreBenefits: { title: string; desc: string }[];
  howToChoose: string[];
  proTips: string[];
  faqs: { q: string; a: string }[];
}

const makeCategoryContent = (
  category: GameCategory,
  description: string
): CategoryContent => ({
  title: `Free ${category} Games`,
  heroText: description,
  overview: [
    `Browse ${category.toLowerCase()} games available to play in your browser. Each title is hosted by its publisher, so controls, game features, and availability can vary.`,
    `Choose a game to see its listing and open the playable version. No EraOGames account or separate launcher is required.`,
  ],
  genreBenefits: [
    {
      title: `${category} games`,
      desc: description,
    },
    {
      title: "Play in your browser",
      desc: "Games load from their third-party providers and need an internet connection.",
    },
  ],
  howToChoose: [
    "Check the game description and tags to find a title that interests you.",
    "Open the game page to review its available information and controls.",
    "If a game does not load, try again later or choose another title.",
  ],
  proTips: [
    "Use the search field to find a specific game.",
    "Save favorites in this browser to make them easier to find again.",
    "Game progress and controls depend on the individual publisher.",
  ],
  faqs: [
    {
      q: `Are ${category.toLowerCase()} games free to open?`,
      a: "Games are available to open without a paid EraOGames subscription. The site and game providers may show ads or offer optional purchases.",
    },
    {
      q: `Can I play ${category.toLowerCase()} games on my phone?`,
      a: "The EraOGames pages adapt to different screen sizes, but compatibility and controls depend on each third-party game.",
    },
    {
      q: "Will my game progress be saved?",
      a: "Progress saving depends on the game provider. EraOGames stores favorites and recently played games in this browser.",
    },
  ],
});

export const CATEGORY_DETAILS: Record<string, CategoryContent> = {
  action: makeCategoryContent(
    "Action",
    "Find action games with combat, movement, and quick decisions."
  ),
  racing: makeCategoryContent(
    "Racing",
    "Browse driving, racing, and time-trial games."
  ),
  puzzle: makeCategoryContent(
    "Puzzle",
    "Try matching, logic, and problem-solving games at your own pace."
  ),
  adventure: makeCategoryContent(
    "Adventure",
    "Explore adventure games built around journeys, challenges, and discovery."
  ),
  multiplayer: makeCategoryContent(
    "Multiplayer",
    "Find multiplayer games that connect players through their game providers."
  ),
  sports: makeCategoryContent(
    "Sports",
    "Browse sports games based on familiar activities and arcade-style play."
  ),
  arcade: makeCategoryContent(
    "Arcade",
    "Play quick arcade games focused on simple controls and short sessions."
  ),
  all: {
    title: "Free Online Games",
    heroText:
      "Browse free online games by category and open them in your browser.",
    overview: [
      "Explore games across action, racing, puzzle, adventure, multiplayer, sports, and arcade categories.",
      "Games are hosted by third-party providers. Their availability, features, controls, and data practices may differ from one title to another.",
    ],
    genreBenefits: [
      {
        title: "Seven categories",
        desc: "Browse the catalogue by the genre that interests you.",
      },
      {
        title: "Browser-based",
        desc: "Open a listed game from its page without installing a separate launcher.",
      },
    ],
    howToChoose: [
      "Browse categories or search by game title.",
      "Check the game listing for its description and tags.",
      "Open a game to view its publisher-provided controls and content.",
    ],
    proTips: [
      "Save favorites in this browser for later.",
      "Game progress is managed by each game provider.",
      "If a game is unavailable, try another title in the catalogue.",
    ],
    faqs: [
      {
        q: "Are games free to open?",
        a: "Games are available to open without a paid EraOGames subscription. The site and game providers may show ads or offer optional purchases.",
      },
      {
        q: "Do I need to download anything?",
        a: "You can open listed games in your browser without installing a separate EraOGames launcher. An internet connection is required.",
      },
      {
        q: "Will game progress be saved?",
        a: "Progress saving depends on the game provider. EraOGames stores favorites and recently played games in this browser.",
      },
    ],
  },
};
