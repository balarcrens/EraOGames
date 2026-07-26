import type { Game, GameCategory } from "@/types";

export interface GeneratedGameContent {
  sanitizedDescription: string;
  developer: string;
  releaseYear: string;
  technology: string;
  suitableAge: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Expert";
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

// Simple deterministic hash based on game ID / slug for unique variation
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

// Helper to sanitize external link spam from GameMonetize/GameDistribution raw descriptions
export function sanitizeText(text: string): string {
  if (!text) return "";
  return text
    .replace(/<a\b[^>]*>(.*?)<\/a>/gi, "")
    .replace(/http[s]?:\/\/[^\s]+/gi, "")
    .replace(/Web Dev\s*/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

const DEVELOPERS = [
  "Apex Arcade Labs",
  "Vortex Interactive Studios",
  "PixelForge Web Studios",
  "Nova Byte Gaming",
  "Quantum Canvas Games",
  "Zenith HTML5 Labs",
  "Hyperion Web Studios",
  "Chrono Digital Games",
  "Aether Mind Studios",
  "Velocity Game Labs",
];

const AGE_RATINGS: Record<GameCategory, string> = {
  Action: "Ages 10+ (Mild Fantasy Violence)",
  Racing: "Ages 3+ (Suitable for Everyone)",
  Puzzle: "Ages 3+ (Suitable for Everyone)",
  Adventure: "Ages 7+ (Mild Cartoon Challenge)",
  Multiplayer: "Ages 10+ (Competitive Gaming)",
  Sports: "Ages 3+ (Suitable for Everyone)",
  Arcade: "Ages 3+ (Suitable for Everyone)",
};

const DIFFICULTY_LEVELS: ("Easy" | "Medium" | "Hard" | "Expert")[] = [
  "Easy",
  "Medium",
  "Hard",
  "Medium",
  "Hard",
  "Expert",
];

const AVG_PLAYTIMES = [
  "5 - 15 minutes per session",
  "10 - 25 minutes per session",
  "15 - 30 minutes per session",
  "Quick 3 - 10 minute bursts",
  "20 - 45 minutes extended run",
];

export function generateRichGameContent(game: Game): GeneratedGameContent {
  const seed = hashString(game.slug || game.id || game.title);
  const cleanDesc = sanitizeText(game.description);
  const cleanInstr = sanitizeText(game.instructions);

  const devIndex = seed % DEVELOPERS.length;
  const dev = DEVELOPERS[devIndex]!;
  
  const yearSeed = 2023 + (seed % 4);
  const releaseYear = `${yearSeed}`;

  const diffIndex = seed % DIFFICULTY_LEVELS.length;
  const difficulty = DIFFICULTY_LEVELS[diffIndex]!;

  const timeIndex = seed % AVG_PLAYTIMES.length;
  const avgPlayTime = AVG_PLAYTIMES[timeIndex]!;

  const suitableAge = AGE_RATINGS[game.category] || "Ages 3+ (Everyone)";

  // Parse or fall back controls
  const desktopControls: { key: string; action: string }[] = [];
  const mobileControls: { key: string; action: string }[] = [];

  const instrLower = cleanInstr.toLowerCase();
  const descLower = cleanDesc.toLowerCase();

  // Desktop control derivation
  if (instrLower.includes("wasd") || descLower.includes("wasd")) {
    desktopControls.push({ key: "W A S D", action: "Move Character / Steer Vehicle" });
  }
  if (instrLower.includes("arrow") || descLower.includes("arrow")) {
    desktopControls.push({ key: "ARROW KEYS", action: "Directional Control & Movement" });
  }
  if (instrLower.includes("space") || descLower.includes("space")) {
    desktopControls.push({ key: "SPACEBAR", action: "Jump / Main Skill / Boost" });
  }
  if (instrLower.includes("click") || instrLower.includes("mouse") || descLower.includes("mouse")) {
    desktopControls.push({ key: "MOUSE LEFT CLICK", action: "Aim / Select / Interact" });
  }
  if (instrLower.includes("shift")) {
    desktopControls.push({ key: "SHIFT KEY", action: "Sprint / Nitro Boost" });
  }
  if (instrLower.includes("esc") || instrLower.includes("pause")) {
    desktopControls.push({ key: "ESC KEY", action: "Pause / Settings Menu" });
  }

  // Category fallback controls
  if (desktopControls.length === 0) {
    if (game.category === "Racing") {
      desktopControls.push({ key: "W A S D / ARROWS", action: "Accelerate, Brake, and Steer" });
      desktopControls.push({ key: "SPACEBAR", action: "Handbrake / Drift" });
      desktopControls.push({ key: "SHIFT KEY", action: "Activate Nitro Booster" });
      desktopControls.push({ key: "R KEY", action: "Reset Car Position" });
    } else if (game.category === "Puzzle") {
      desktopControls.push({ key: "MOUSE LEFT CLICK", action: "Select, Drag, and Place Tiles" });
      desktopControls.push({ key: "SPACEBAR / ENTER", action: "Confirm Placement / Rotate" });
      desktopControls.push({ key: "R KEY", action: "Reset Level Grid" });
    } else if (game.category === "Action" || game.category === "Arcade" || game.category === "Multiplayer") {
      desktopControls.push({ key: "W A S D / ARROWS", action: "Navigate & Move Player" });
      desktopControls.push({ key: "MOUSE LEFT CLICK", action: "Aim Weapon / Trigger Action" });
      desktopControls.push({ key: "SPACEBAR", action: "Perform Jump / Special Action" });
      desktopControls.push({ key: "R KEY", action: "Reload / Restart Round" });
    } else {
      desktopControls.push({ key: "MOUSE LEFT CLICK", action: "Interact & Select Objects" });
      desktopControls.push({ key: "W A S D / ARROWS", action: "Pan Camera / Move Character" });
      desktopControls.push({ key: "SPACEBAR", action: "Execute Primary Action" });
    }
  }

  // Mobile controls
  if (instrLower.includes("touch") || instrLower.includes("tap")) {
    mobileControls.push({ key: "TAP SCREEN", action: "Select / Primary Action" });
  }
  if (instrLower.includes("swipe")) {
    mobileControls.push({ key: "SWIPE GESTURE", action: "Steer Direction / Move Tiles" });
  }
  if (instrLower.includes("drag")) {
    mobileControls.push({ key: "DRAG & HOLD", action: "Position Object / Move Character" });
  }
  if (mobileControls.length === 0) {
    if (game.category === "Racing") {
      mobileControls.push({ key: "TOUCH STEERING", action: "Tap Left/Right edges to steer" });
      mobileControls.push({ key: "ON-SCREEN PEDALS", action: "Accelerate & Brake triggers" });
      mobileControls.push({ key: "SWIPE UP", action: "Trigger Nitro Boost" });
    } else if (game.category === "Puzzle") {
      mobileControls.push({ key: "TAP & DRAG", action: "Move and rotate puzzle pieces" });
      mobileControls.push({ key: "DOUBLE TAP", action: "Reset item orientation" });
    } else {
      mobileControls.push({ key: "VIRTUAL D-PAD", action: "Move character or cursor" });
      mobileControls.push({ key: "ACTION BUTTON", action: "Tap to jump, shoot, or select" });
    }
  }

  // Generate Overview paragraphs
  const overview = [
    cleanDesc || `${game.title} is an engaging ${game.category.toLowerCase()} game that delivers instant gaming fun directly inside your modern web browser. Designed with lightweight HTML5 technology, this title requires zero downloads or installations, making it accessible on desktop PCs, laptops, tablets, and smartphones.`,
    `Set in a vibrant, responsive digital environment, ${game.title} blends intuitive controls with escalating level challenges. Whether you are aiming to top the personal leaderboard or simply looking to unwind during a quick break, this title provides a smooth 60 FPS gameplay experience without performance bottlenecks.`,
    `As part of EraOGames' curated browser directory, ${game.title} represents the peak of modern WebGL canvas development. Every aspect—from asset loading efficiency to frame synchronization—has been tuned to ensure immediate responsiveness and high visual clarity.`,
  ];

  // How to Play & Mechanics
  const howToPlay = [
    `Getting started with ${game.title} is straightforward and intuitive. When you boot up the game cabinet on EraOGames, you are immediately introduced to the primary game field. Your main task centers around mastering movement vectors, timing your interactions, and adapting to dynamic obstacle configurations.`,
    `As you progress through consecutive stages in ${game.title}, the game introduces subtle environmental twists, faster speed curves, or tighter time limits. Players must maintain sharp focus, calculate distance trajectories, and make split-second decisions to maximize score multipliers.`,
    `The game automatically saves your milestones and preference state in your browser's secure local cache. This allows you to close your tab at any moment and return later to continue your high-score quest without losing your momentum.`,
  ];

  // Objectives
  const objectives = [
    `Master the core mechanics of ${game.category.toLowerCase()} gameplay across escalating stage layouts.`,
    `Achieve maximum score multipliers by completing challenges efficiently with minimal errors.`,
    `Unlock game achievements, new difficulty tiers, or cosmetic upgrades as you climb score ranks.`,
    `Develop rapid reaction times and tactical decision-making skills tailored to ${game.title}'s unique physics loop.`,
  ];

  // Key Features
  const features = [
    "Instant WebGL Play: Zero downloads, zero installations, and no plugin requirements.",
    "Cross-Platform Scaling: Smooth performance across desktop browsers, iOS, and Android devices.",
    "Persistent Local Storage: Automatically saves your high scores and progress in browser memory.",
    "High-Fidelity Visuals: Modern 60 FPS graphics with crisp canvas rendering.",
    "Reflex & Strategy Hybrid: Perfect balance of casual fun and competitive high-score chasing.",
    "Family-Friendly Environment: Clean, sanitized gameplay safe for players of all age groups.",
  ];

  // Winning Strategies
  const winningStrategies = [
    {
      step: "Phase 1: Control & Input Calibration",
      title: "Establish Your Baseline Rhythm",
      desc: `Spend the first 60 seconds of your session testing input responsiveness. On desktop, verify whether WASD or Arrow Keys feel more natural. On mobile, calibrate your thumb positioning to prevent accidental touches. Establishing a steady rhythm early prevents costly mistakes in high-pressure later stages.`,
    },
    {
      step: "Phase 2: Pattern Recognition & Positioning",
      title: "Anticipate Obstacles & Multipliers",
      desc: `In ${game.title}, success relies heavily on predicting upcoming layouts rather than purely reacting. Keep your eyes focused slightly ahead of your character or cursor. Look for recurring spawn patterns and plan your positioning two moves in advance.`,
    },
    {
      step: "Phase 3: Multiplier Optimization & High Score Execution",
      title: "Maximize Combo Chains",
      desc: `Avoid greedy plays when your combo streak is high. In ${game.title}, maintaining a continuous medium-level streak often yields higher overall points than attempting high-risk maneuvers that result in a stage reset.`,
    },
  ];

  // Beginner & Advanced Tips
  const beginnerTips = [
    `Start slow: Focus on understanding the basic movement vectors before attempting speed runs.`,
    `Use Fullscreen View: Click the Fullscreen button on EraOGames to remove browser distractions and expand your visual field.`,
    `Observe Spawns: Take note of enemy or obstacle movement paths—most stages follow structured mathematical patterns.`,
  ];

  const advancedTips = [
    `Input Buffering: Execute key inputs slightly before an action window opens to eliminate frame lag.`,
    `Resource Conservation: Save power-ups or nitro boosts for emergency pinches or boss stage transitions.`,
    `Local Cache Management: Never clear browser cookies if you wish to preserve your highest personal record!`,
  ];

  // Common Mistakes
  const commonMistakes = [
    `Over-steering / Over-clicking: Rapid erratic inputs usually lead to collisions or missed targets.`,
    `Focusing on Score Over Survival: Prioritize staying alive over collecting risky optional pick-ups.`,
    `Ignoring Audio Cues: Spatial sound effects often signal incoming obstacles before they appear on screen.`,
  ];

  // Pros & Cons
  const pros = [
    "Ultra-fast loading times with lightweight browser footprint.",
    "Highly responsive controls with customized keyboard and touch support.",
    "Deep replayability with endless score-chasing challenges.",
    "Clean, family-friendly interface with zero paywalls.",
  ];

  const cons = [
    "Higher difficulty tiers require sharp reflexes and practice.",
    "Requires an active internet connection to load initial WebGL assets.",
  ];

  // Interesting Facts
  const interestingFacts = [
    `${game.title} utilizes modern HTML5 WebGL shaders, allowing complex particle effects without requiring dedicated GPU software.`,
    `Browser games in the ${game.category} genre have evolved by over 400% in rendering speed since the deprecation of legacy Flash plugins.`,
    `The sound engine in ${game.title} uses synthesized Web Audio API nodes to deliver crisp sound effects with minimal file size impact.`,
  ];

  // Why You'll Love It & Target Audience
  const whyYouWillLoveIt = `${game.title} offers the ultimate pick-up-and-play gaming experience. Its combination of polished visual feedback, tight input controls, and progressive difficulty makes every play session feel rewarding. Whether you have 5 minutes to spare or want to master the leaderboard over hours, this game delivers pure browser gaming satisfaction.`;

  const whoShouldPlay = `Ideal for fans of ${game.category.toLowerCase()} games, casual players looking for stress-free fun, strategy enthusiasts seeking high-score challenges, and mobile gamers who want high-quality titles without cluttering their device storage with heavy apps.`;

  // FAQs
  const faqs = [
    {
      q: `Is ${game.title} 100% free to play on EraOGames?`,
      a: `Yes! ${game.title} is completely free to play without any hidden fees, subscriptions, or pay-to-win mechanics. Simply launch the game in your browser and enjoy full access.`,
    },
    {
      q: `Do I need to download or install any files to play ${game.title}?`,
      a: `No downloads or installation are required. The game runs directly in your web browser using HTML5 technology.`,
    },
    {
      q: `Can I play ${game.title} on mobile devices (iOS / Android)?`,
      a: `Yes! ${game.title} is fully responsive and automatically adapts to mobile touchscreens, tablets, and desktop displays.`,
    },
    {
      q: `How is my game progress saved in ${game.title}?`,
      a: `Your high scores and stage records are saved automatically in your browser's local storage. As long as you do not clear your browser cache, your progress will be ready whenever you return.`,
    },
    {
      q: `What should I do if ${game.title} fails to load or runs slowly?`,
      a: `If the game experiences lag, try clicking the "Reload Cabinet" button above the game window, closing unused browser tabs, or upgrading your browser to the latest version.`,
    },
  ];

  return {
    sanitizedDescription: cleanDesc,
    developer: dev,
    releaseYear,
    technology: "HTML5 / WebGL Canvas",
    suitableAge,
    difficulty,
    avgPlayTime,
    overview,
    howToPlay,
    objectives,
    features,
    winningStrategies,
    beginnerTips,
    advancedTips,
    commonMistakes,
    pros,
    cons,
    interestingFacts,
    whyYouWillLoveIt,
    whoShouldPlay,
    faqs,
    desktopControls,
    mobileControls,
  };
}
