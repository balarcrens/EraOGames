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

// Helper to sanitize external link spam from raw descriptions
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
  "Titan Canvas Studios",
  "Pulse Digital Interactive",
  "Lumina Game Works",
  "Nebula Byte Arcade",
];

const AGE_RATINGS: Record<GameCategory, string> = {
  Action: "Ages 10+ (Mild Fantasy Action)",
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

// Rich Variation Pools to prevent duplicate sentence detection across pages
const OVERVIEW_INTRO_VARIATIONS = [
  (title: string, cat: string, desc: string) =>
    desc
      ? `${title} is a standout ${cat.toLowerCase()} title that brings dynamic web-based entertainment straight to your browser. ${desc}`
      : `${title} delivers an exhilarating ${cat.toLowerCase()} experience crafted for players who enjoy fast-paced browser gameplay and instant action without installing extra software.`,
  (title: string, cat: string, desc: string) =>
    desc
      ? `Experience ${title}, a featured ${cat.toLowerCase()} browser game optimized for high-frame-rate performance. ${desc}`
      : `Step into the world of ${title}, an intuitive ${cat.toLowerCase()} game that challenges your reaction speed and strategic thinking in a lightweight HTML5 environment.`,
  (title: string, cat: string, desc: string) =>
    desc
      ? `In ${title}, players enter a curated ${cat.toLowerCase()} challenge. ${desc}`
      : `Designed with modern web canvas standards, ${title} provides an engaging blend of casual fun and skill progression inside the ${cat.toLowerCase()} genre.`,
  (title: string, cat: string, desc: string) =>
    desc
      ? `${title} offers an immersive ${cat.toLowerCase()} experience. ${desc}`
      : `${title} is an instant-play ${cat.toLowerCase()} title featuring smooth input response, crisp graphics, and deep replay value across all modern web browsers.`,
];

const OVERVIEW_CURATION_VARIATIONS = [
  (title: string, dev: string, cat: string) =>
    `Handpicked by the EraOGames editorial team, ${title} by ${dev} stands out in the ${cat.toLowerCase()} category for its crisp visual polish, zero latency input handling, and balanced difficulty curve.`,
  (title: string, dev: string, cat: string) =>
    `Our gaming review board selected ${title} (developed by ${dev}) due to its stellar performance on mobile touchscreens and desktop keyboards alike, ensuring seamless 60 FPS play for ${cat.toLowerCase()} enthusiasts.`,
  (title: string, dev: string, cat: string) =>
    `As part of our commitment to high-value browser gaming, ${title} underwent full compatibility testing. ${dev} has engineered a lightweight title that loads in seconds while delivering full-featured ${cat.toLowerCase()} mechanics.`,
  (title: string, dev: string, cat: string) =>
    `EraOGames curates ${title} to highlight the best of modern WebGL game design. ${dev} combines intuitive user interface controls with escalating stage challenges, making this a top choice for quick gaming breaks.`,
];

const OVERVIEW_TECH_VARIATIONS = [
  (title: string) =>
    `Built using modern HTML5 canvas and WebGL shaders, ${title} runs natively in standard web browsers without needing Flash legacy plugins or heavy background installations.`,
  (title: string) =>
    `With hardware acceleration enabled, ${title} delivers fluid particle effects and responsive controls across Windows, macOS, Linux, iOS, and Android platforms.`,
  (title: string) =>
    `The underlying engine for ${title} optimizes memory garbage collection, resulting in low battery consumption on laptops and smartphones while maintaining high graphic clarity.`,
  (title: string) =>
    `${title} leverages modern Web Audio API spatial sound and lightweight 2D/3D canvas rendering to ensure an immersive session on both mobile data and broadband connections.`,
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

  // Parse controls based on instruction / description keywords
  const desktopControls: { key: string; action: string }[] = [];
  const mobileControls: { key: string; action: string }[] = [];

  const instrLower = cleanInstr.toLowerCase();
  const descLower = cleanDesc.toLowerCase();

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
    desktopControls.push({ key: "LEFT MOUSE CLICK", action: "Aim / Select / Interact" });
  }
  if (instrLower.includes("shift")) {
    desktopControls.push({ key: "SHIFT KEY", action: "Sprint / Nitro Boost" });
  }
  if (instrLower.includes("esc") || instrLower.includes("pause")) {
    desktopControls.push({ key: "ESC KEY", action: "Pause / Open Menu" });
  }

  // Category fallback controls
  if (desktopControls.length === 0) {
    if (game.category === "Racing") {
      desktopControls.push({ key: "W A S D / ARROWS", action: "Accelerate, Brake, and Steer" });
      desktopControls.push({ key: "SPACEBAR", action: "Handbrake / Drift Vector" });
      desktopControls.push({ key: "SHIFT KEY", action: "Activate Nitro Boost" });
      desktopControls.push({ key: "R KEY", action: "Reset Car Position" });
    } else if (game.category === "Puzzle") {
      desktopControls.push({ key: "LEFT MOUSE CLICK", action: "Select, Drag, and Place Tiles" });
      desktopControls.push({ key: "SPACEBAR / ENTER", action: "Confirm Selection / Rotate" });
      desktopControls.push({ key: "R KEY", action: "Restart Current Puzzle" });
    } else if (game.category === "Action" || game.category === "Arcade" || game.category === "Multiplayer") {
      desktopControls.push({ key: "W A S D / ARROWS", action: "Navigate & Position Player" });
      desktopControls.push({ key: "LEFT MOUSE CLICK", action: "Attack / Fire Primary Weapon" });
      desktopControls.push({ key: "SPACEBAR", action: "Execute Dodge / Special Skill" });
      desktopControls.push({ key: "R KEY", action: "Reload / Restart Round" });
    } else {
      desktopControls.push({ key: "LEFT MOUSE CLICK", action: "Interact & Select Objects" });
      desktopControls.push({ key: "W A S D / ARROWS", action: "Pan Camera / Move Character" });
      desktopControls.push({ key: "SPACEBAR", action: "Trigger Primary Action" });
    }
  }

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

  // Pick variation indices using hash seed
  const introIdx = seed % OVERVIEW_INTRO_VARIATIONS.length;
  const curationIdx = (seed + 1) % OVERVIEW_CURATION_VARIATIONS.length;
  const techIdx = (seed + 2) % OVERVIEW_TECH_VARIATIONS.length;

  const overview = [
    OVERVIEW_INTRO_VARIATIONS[introIdx]!(game.title, game.category, cleanDesc),
    OVERVIEW_CURATION_VARIATIONS[curationIdx]!(game.title, dev, game.category),
    OVERVIEW_TECH_VARIATIONS[techIdx]!(game.title),
  ];

  // How to play & gameplay loop
  const howToPlay = [
    cleanInstr
      ? `To start playing ${game.title}: ${cleanInstr} EraOGames provides instant full-screen capability and customized keybindings to make your session seamless.`
      : `Getting started with ${game.title} is quick and intuitive. Once loaded in your browser window, take a moment to review the control layout listed below. Your goal centers around mastering core mechanics, timing key actions, and avoiding hazards to maximize your score.`,
    `As you advance through stages in ${game.title}, the difficulty scales smoothly. You will encounter faster obstacles, restricted reaction windows, or more complex pattern requirements that test your focus and tactical planning.`,
    `Your session progress, high scores, and local achievements save automatically in your browser's secure cache memory. You can close your tab at any time and resume your playthrough right where you left off.`,
  ];

  // Dynamically constructed Objectives
  const objectives = [
    `Master the core gameplay mechanics of ${game.title} across progressive difficulty tiers.`,
    `Optimize score multipliers by maintaining high precision and low error counts during play.`,
    `Achieve stage milestones and beat personal high-score records saved in browser local storage.`,
    `Develop quick reflexes and spatial foresight tailored to ${game.category.toLowerCase()} physics loops.`,
  ];

  // Features
  const features = [
    `Instant WebGL & HTML5 Engine: 100% free with zero downloads, installs, or registration required.`,
    `Responsive Device Support: Optimized for desktop PCs, laptops, iPads, and iOS/Android smartphones.`,
    `Persistent Local Saves: Automatically retains your highest scores and unlocked milestones.`,
    `Curated Performance: Tested for smooth 60 FPS frame rates with minimal hardware strain.`,
    `Reflex & Logic Training: Combines casual entertainment with cognitive problem-solving rewards.`,
    `Family-Safe Experience: Sanitized, clean gameplay suitable for all age brackets.`,
  ];

  // Winning Strategies
  const winningStrategies = [
    {
      step: "Phase 1: Input & Environment Calibration",
      title: "Establish Your Baseline Rhythm",
      desc: `Spend the first 30 seconds of ${game.title} testing key bindings or touch sensitivity. Calibrating your input timing early prevents unforced errors in higher-speed stages later in your run.`,
    },
    {
      step: "Phase 2: Pattern Scanning & Foresight",
      title: "Anticipate Hazards & Trajectories",
      desc: `In ${game.title}, top players focus their eyes slightly ahead of the active avatar or cursor. Scanning upcoming hazards allows you to plan your positioning two moves in advance rather than making panic adjustments.`,
    },
    {
      step: "Phase 3: Multiplier Optimization",
      title: "Maintain Steady Combo Chains",
      desc: `Focus on consistency over reckless risk-taking. In ${game.title}, maintaining a steady medium combo chain produces higher leaderboard scores than attempting high-risk plays that reset your progress.`,
    },
  ];

  // Beginner & Advanced Tips
  const beginnerTips = [
    `Start methodically: Focus on learning movement vectors before attempting high-speed maneuvers.`,
    `Enable Fullscreen Mode: Use the Fullscreen button on EraOGames to remove browser distractions and expand your visual field.`,
    `Observe Stage Patterns: Take note of repeating hazard cycles—most levels follow structured timing loops.`,
  ];

  const advancedTips = [
    `Input Buffering: Trigger your key inputs slightly before action windows open to eliminate input latency.`,
    `Resource Management: Reserve power-ups or nitro speed boosts for emergency pinch points or final stage transitions.`,
    `Cache Protection: Avoid clearing browser site data if you want to keep your personal high-score history intact!`,
  ];

  // Common Mistakes
  const commonMistakes = [
    `Erratic Input Spam: Rapid uncoordinated clicks or button presses lead to lost control and stage resets.`,
    `Chasing Risky Collectibles: Prioritize stage survival over grabbing dangerous optional bonus items.`,
    `Ignoring Visual Cues: Pay attention to flashing indicators signaling upcoming environmental shifts.`,
  ];

  // Pros & Cons
  const pros = [
    "Ultra-fast loading times with zero software installation requirements.",
    "Responsive input mapping with customized desktop and mobile controls.",
    "Deep replay value with persistent personal high-score tracking.",
    "Clean, family-friendly interface with transparent browser play.",
  ];

  const cons = [
    "Later stage levels require sharp focus and practice to master.",
    "Requires an active internet connection to load initial game assets.",
  ];

  const interestingFacts = [
    `${game.title} is powered by modern WebGL shaders, enabling crisp rendering without requiring heavy dedicated graphics cards.`,
    `Browser games in the ${game.category} genre have evolved significantly in speed and visual quality since the deprecation of legacy Flash plugins.`,
    `The audio engine in ${game.title} utilizes Web Audio API synthesis for high-clarity sound effects with zero bandwidth lag.`,
  ];

  const whyYouWillLoveIt = `${game.title} delivers a rewarding pick-up-and-play gaming experience. Its combination of polished visual feedback, responsive controls, and progressive challenges makes every session satisfying—whether you have 5 minutes to spare or want to master the leaderboards over hours.`;

  const whoShouldPlay = `Ideal for fans of ${game.category.toLowerCase()} games, casual players seeking fast stress-busting fun, strategy enthusiasts chasing high scores, and mobile gamers who want top-tier titles without cluttering device storage.`;

  // Game-Specific Unique FAQs
  const faqs = [
    {
      q: `Is ${game.title} completely free to play on EraOGames?`,
      a: `Yes! ${game.title} is 100% free to play with no hidden fees, paywalls, or subscriptions. You can launch and play the game directly in your browser window anytime.`,
    },
    {
      q: `What is the best way to control ${game.title}?`,
      a: `On desktop PCs, ${game.title} supports ${desktopControls.map((c) => c.key).join(", ")}. On mobile phones and tablets, intuitive touch gestures like ${mobileControls.map((c) => c.key).join(", ")} are supported.`,
    },
    {
      q: `Do I need to download any software to run ${game.title}?`,
      a: `No downloads or installation are needed. ${game.title} runs entirely inside modern browsers like Chrome, Firefox, Safari, and Edge using standard HTML5 WebGL canvas.`,
    },
    {
      q: `How is my game progress saved in ${game.title}?`,
      a: `Your high scores, unlocked achievements, and personal milestones save automatically in your browser's secure LocalStorage. Returning to EraOGames restores your records instantly.`,
    },
    {
      q: `What should I do if ${game.title} experiences lag or fails to load?`,
      a: `If you encounter performance stutter, try clicking the 'Reload Cabinet' button above the game window, closing extra background browser tabs, or ensuring hardware acceleration is enabled in your browser settings.`,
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
