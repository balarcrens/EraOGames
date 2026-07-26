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

export const CATEGORY_DETAILS: Record<string, CategoryContent> = {
  action: {
    title: "Action & Combat Browser Games - High-Octane Instant Play",
    heroText: "Dive into fast-paced action games testing your reflexes, hand-eye coordination, and tactical decision making without any installation required.",
    overview: [
      "Action browser games represent one of the most dynamic segments in modern web entertainment. Driven by modern HTML5 WebGL canvas engines, these titles offer rapid 60 FPS gameplay, fluid particle physics, and instant control response directly in your web browser tab.",
      "In this curated collection, you will find tower defense hybrids, reflex arcade shooters, arena brawlers, and survival platformers. Unlike traditional downloadable titles that require gigabytes of disk space and complex launchers, EraOGames enables instant zero-latency access on any PC, tablet, or smartphone.",
      "Whether you have five minutes for a quick stress-busting action stage or hours to master wave defense algorithms, our action games are handpicked for quality, fairness, and visual fidelity."
    ],
    genreBenefits: [
      { title: "Reflex & Neural Speed", desc: "Action games require split-second visual analysis and rapid motor responses, strengthening reaction time." },
      { title: "Stress Relief & Flow State", desc: "The intense focus demanded by high-speed action creates a meditative flow state that clears mental fatigue." },
      { title: "Strategic Resource Management", desc: "Tower defense and survival action games teach long-term tactical planning and resource allocation under pressure." },
      { title: "Spatial Coordination", desc: "Navigating complex arenas while aiming projectile trajectories improves 2D and 3D spatial awareness." }
    ],
    howToChoose: [
      "Assess Your Preferred Pace: If you prefer fast reflexes, choose reflex shooters; if you like planning, choose tower defense.",
      "Check Control Requirements: Some action games shine with Mouse + WASD keyboard layouts, while others are optimized for touchscreens.",
      "Look at Stage Length: Single-run survival games are great for 5-minute sessions, while campaign action games suit longer play sessions."
    ],
    proTips: [
      "Calibrate Keyboard Controls: Spend your first 30 seconds testing movement vectors and key sensitivities.",
      "Utilize Fullscreen Mode: Expand your viewport on EraOGames to eliminate browser tab distractions.",
      "Focus on Combo Chains: In defense games, keeping continuous merge combos yields significantly higher score multipliers than sporadic upgrades."
    ],
    faqs: [
      { q: "Are all action games on EraOGames free to play?", a: "Yes! All action games are 100% free with no hidden payments, accounts, or download requirements." },
      { q: "Can I play action games on mobile phones?", a: "Absoluty! Every action title on EraOGames features responsive HTML5 touch controls for iOS and Android." },
      { q: "Do these action games require high-end graphics cards?", a: "No. Modern HTML5 WebGL shaders are optimized to run smoothly on integrated graphics and mobile processors." },
      { q: "How is my high score saved in action games?", a: "Your scores and stage milestones save automatically in your browser's local storage memory." }
    ]
  },
  racing: {
    title: "Racing & Drifting Games - High-Speed Automotive Physics",
    heroText: "Feel the adrenaline of high-speed racing, precision drifting, and time trials across neon city tracks and rugged terrain.",
    overview: [
      "Racing browser games deliver the thrill of motorsport without requiring heavy desktop installations. Powered by lightweight WebGL 3D physics engines, modern web racing games simulate real-time tire friction, momentum conservation, and high-speed drift mechanics.",
      "From urban street racers navigating heavy highway traffic to off-road stunt tracks and precision time-trial courses, our racing gallery caters to both casual drivers and hardcore speed runners.",
      "On EraOGames, every vehicle cabinet features tuned steering response and responsive frame rates, giving you total control over every turn and nitro boost."
    ],
    genreBenefits: [
      { title: "Precision Motor Control", desc: "Fine-tuning steering angles and drift vectors enhances fine motor control and spatial precision." },
      { title: "Anticipation & Timing", desc: "Predicting turn apexes and traffic gaps sharpens anticipation and split-second judgment." },
      { title: "Focus Under Speed", desc: "Maintaining high speeds while avoiding obstacles trains sustained focus in high-stimulus environments." },
      { title: "Spatial Trajectory Math", desc: "Calculating speed boosts and braking distances reinforces intuitive physics calculation." }
    ],
    howToChoose: [
      "Select Drive Style: Choose street racers for high-speed highway weaving, or drift titles for technical cornering.",
      "Verify Input Preference: Keyboard Arrow/WASD controls excel on desktop, while touch buttons work great on mobile.",
      "Choose Mode: Pick endless traffic dodge for score chasing or lap racing for circuit competition."
    ],
    proTips: [
      "Master the Drift Tap: Release acceleration momentarily while tapping the handbrake to initiate smooth drifts.",
      "Save Nitro for Straights: Apply speed boosts on straight stretches rather than sharp turns to avoid wall collisions.",
      "Quick Respawn: Use the reset car shortcut immediately if you crash to keep your time trial pace."
    ],
    faqs: [
      { q: "Are 3D racing games smooth on browser?", a: "Yes, WebGL technology allows 60 FPS 3D vehicle rendering inside standard web browsers." },
      { q: "Do I need a steering wheel controller?", a: "No, keyboard arrows, WASD, and mobile touch buttons are fully supported and tuned for easy steering." },
      { q: "Can I save my unlocked racing cars?", a: "Yes, vehicle unlocks and progress persist in your browser's local cache." }
    ]
  },
  puzzle: {
    title: "Puzzle & Brain Logic Games - Sharpen Your Thinking",
    heroText: "Challenge your mind with spatial logic puzzles, sliding number blocks, pattern matching, and relaxing brain training games.",
    overview: [
      "Puzzle browser games offer a rewarding mental workout designed to test spatial reasoning, pattern recognition, and flexible problem solving. Free from time pressure, puzzle titles allow players to calculate moves methodically.",
      "Our curated puzzle collection ranges from elegant ring rotation physics and tile sliding to mathematical grid challenges and casual color matching. These games are ideal for daily mental exercises and stress relief.",
      "Every puzzle on EraOGames is built to load instantly with zero ads blocking your thought process, making it easy to enjoy quick brain-training sessions."
    ],
    genreBenefits: [
      { title: "Enhanced Spatial Logic", desc: "Rotating and fitting shapes strengthens mental visualization and 3D spatial orientation." },
      { title: "Working Memory Exercise", desc: "Holding multi-step puzzle solutions in mind exercises short-term working memory capacity." },
      { title: "Stress Reduction", desc: "Methodical puzzle solving induces calm focus, lowering stress and anxiety." },
      { title: "Flexible Problem Solving", desc: "Adapting strategies when initial attempts fail fosters cognitive flexibility." }
    ],
    howToChoose: [
      "Identify Your Goal: Choose relaxing ring puzzles for stress relief, or sliding numbers for mathematical challenges.",
      "Consider Time Availability: Single-level logic puzzles can be solved in 2 minutes, while multi-tier puzzle packs offer ongoing progression.",
      "Select Interaction Style: Touch dragging is super satisfying on mobile, while mouse clicking offers pixel-perfect accuracy on desktop."
    ],
    proTips: [
      "Work Backwards from the Solution: Visualize the completed puzzle configuration before making your first move.",
      "Look for Fixed Anchors: Identify static tiles or key rings that cannot be moved to anchor your strategy.",
      "Take Breaks on Hard Levels: Stepping away for a few minutes often allows your brain to spot obvious solutions upon returning."
    ],
    faqs: [
      { q: "Are puzzle games good for brain health?", a: "Yes! Studies show regular engagement with logic puzzles improves working memory and analytical skills." },
      { q: "Are there time limits on puzzle games?", a: "Most of our puzzle games allow relaxed, untimed play so you can think at your own pace." },
      { q: "Does my puzzle progress save automatically?", a: "Yes, your stage completion and solved puzzles save in your browser memory." }
    ]
  },
  adventure: {
    title: "Adventure & Quest Games - Explore Immersive Worlds",
    heroText: "Embark on endless runner quests, thematic platform journeys, and rich story-driven browser adventures.",
    overview: [
      "Adventure games transport players into imaginative worlds filled with exploration, obstacles, and quest milestones. Harnessing modern canvas techniques, browser adventure titles combine responsive movement with rich visual storytelling.",
      "Our adventure collection features procedural endless runners, platforming courses, side-scrolling exploration, and physics-based quest runs.",
      "With zero downloads required, EraOGames provides instant entry into fantasy, sci-fi, and cartoon realms accessible on any device."
    ],
    genreBenefits: [
      { title: "Imaginative Engagement", desc: "Exploring varied environment themes stimulates creative thinking and narrative appreciation." },
      { title: "Perceptual Processing", desc: "Tracking moving platforms and hazards improves visual scanning and obstacle detection." },
      { title: "Goal-Oriented Perseverance", desc: "Overcoming challenging platform jumps builds resilience and determination." }
    ],
    howToChoose: [
      "Choose Quest Format: Endless runners test endurance, while level platformers focus on precision jumping.",
      "Check Theme Appeal: Choose from futuristic cyberpunk, fantasy doodle, or arcade animal worlds.",
      "Match Session Length: Quick runners are great for 5 minutes, while stage quests offer longer adventures."
    ],
    proTips: [
      "Position Character Centrally: Maintain a central screen position in runners to give yourself reaction time for hazards.",
      "Buffer Jump Inputs: Press jump slightly before reaching platform edges to guarantee clean launches.",
      "Collect Power-ups Wisely: Don't risk falling into hazards just to catch non-essential collectibles."
    ],
    faqs: [
      { q: "Do adventure games require account registration?", a: "No! All adventure games are playable instantly without registration." },
      { q: "Can I play adventure games on tablets?", a: "Yes, touch controls and full-screen scaling make them fantastic on iPad and Android tablets." }
    ]
  },
  multiplayer: {
    title: "Multiplayer & Social Arena Games - Instant Online Competition",
    heroText: "Challenge real players or friends in real-time browser arenas, IO games, and competitive leaderboard matches.",
    overview: [
      "Multiplayer browser games connect players in real-time competitive and cooperative arenas with zero installation friction. Featuring low-latency WebSockets and WebRTC networking, these games allow instant matches inside your browser.",
      "Compete in battle royale survival arenas, team sports matches, and social arcade challenges right from your browser window.",
      "EraOGames ensures sanitized, high-speed multiplayer connections so you can focus on outmaneuvering your rivals."
    ],
    genreBenefits: [
      { title: "Strategic Anticipation", desc: "Predicting human opponent moves sharpens tactical foresight." },
      { title: "Social Interaction & Teamwork", desc: "Coordinating with teammates enhances communication and cooperative skills." },
      { title: "Competitive Resilience", desc: "Adapting to diverse player tactics builds emotional resilience and adaptability." }
    ],
    howToChoose: [
      "Select Game Style: IO battle royale for fast solo FFA, or team sports for cooperative fun.",
      "Check Connection: Multiplayer games work best on stable Wi-Fi or wired connections."
    ],
    proTips: [
      "Guard Spawn Zones: Stay alert around player spawn points.",
      "Optimize Latency: Close background downloading tabs before entering multiplayer lobbies."
    ],
    faqs: [
      { q: "Are multiplayer games free on EraOGames?", a: "Yes, all multiplayer games are 100% free." },
      { q: "Do I need to install plugins for online play?", a: "No, all networking runs natively in modern WebSockets within HTML5." }
    ]
  },
  sports: {
    title: "Sports & Physics Skill Games - Master Trajectories & Timing",
    heroText: "Compete in basketball, soccer, bowling, and arcade sports physics games built for speed and precision.",
    overview: [
      "Sports browser games combine real-world athletic concepts with intuitive vector physics. Master shooting arcs, ball trajectories, and defense timing in instantly accessible web games.",
      "From basketball 3-pointer contests to penalty shootout physics and retro arcade tennis, our sports games test your precision and angle calculation.",
      "Every title features tuned touch and keyboard controls designed for instant fun."
    ],
    genreBenefits: [
      { title: "Vector & Angle Perception", desc: "Calculating shot trajectories trains intuitive geometry and force estimation." },
      { title: "Timing & Rhythm", desc: "Releasing shots at peak jump height improves temporal precision." }
    ],
    howToChoose: [
      "Choose Sport: Basketball, soccer, bowling, or arcade tennis.",
      "Select Mechanic: Aim-and-release shooting vs full player control."
    ],
    proTips: [
      "Observe Angle Guides: Use trajectory visual lines to memorize sweet spots.",
      "Control Shot Power: Avoid maximum force gauges unless shooting from deep distance."
    ],
    faqs: [
      { q: "Can I play sports games with touch controls?", a: "Yes, touch swipe and release controls work smoothly on mobile." }
    ]
  },
  arcade: {
    title: "Classic Arcade & Retro Games - Pure Instant Nostalgia",
    heroText: "Relive the golden era of arcade gaming with fast, addictive retro cabinets easy to learn and impossible to put down.",
    overview: [
      "Arcade browser games preserve the legendary spirit of coin-op cabinets. With simple mechanics, instant action, and relentless score chasing, arcade games remain the ultimate casual pastime.",
      "Our arcade hall features classic brick breakers, retro shooters, high-score runners, and pinball physics recreated in modern WebGL.",
      "Enjoy authentic retro sounds, vibrant visual effects, and crisp responsive controls without needing coins or extra hardware."
    ],
    genreBenefits: [
      { title: "Immediate Satisfaction", desc: "Pick-up-and-play loops provide instant fun and stress relief." },
      { title: "High-Score Chasing", desc: "Striving to beat personal records builds focus and goal orientation." }
    ],
    howToChoose: [
      "Select Style: Retro space shooters, brick breakers, or endless clickers."
    ],
    proTips: [
      "Maintain Screen Center Focus: Keep your eyes on approaching hazards rather than your player avatar.",
      "Never Stop Chasing Combos: Multiplier streaks are the key to leaderboard domination."
    ],
    faqs: [
      { q: "Are arcade games suitable for kids?", a: "Yes! All arcade titles are rated safe for all ages." }
    ]
  },
  all: {
    title: "Complete Online Game Directory - 5,000+ Free Browser Games",
    heroText: "Explore our master catalog of high-quality free online games across all categories. Zero downloads, zero paywalls, instant browser play.",
    overview: [
      "Welcome to the EraOGames master game catalog—the premier destination for instant browser gaming. Our platform curates top-tier WebGL and HTML5 titles across action, racing, puzzle, adventure, sports, multiplayer, and classic arcade genres.",
      "We believe online gaming should be frictionless, safe, and beautiful. Every title in our directory undergoes strict performance testing for cross-device compatibility, fast load speeds, and clean family-safe content.",
      "No account registration or heavy app downloads are ever required. Bookmark your favorite games, track your progress locally, and enjoy endless entertainment anytime."
    ],
    genreBenefits: [
      { title: "Complete Cognitive Variety", desc: "Switching between strategy puzzles and fast action games exercises diverse neural pathways." },
      { title: "Universal Accessibility", desc: "Instant play on PC, Mac, Chromebook, iOS, and Android with zero installation requirements." }
    ],
    howToChoose: [
      "Use Category Filters: Narrow down by Action, Racing, Puzzle, Adventure, Sports, or Arcade.",
      "Sort by Popularity / Rating: Discover top community recommendations and newly added releases."
    ],
    proTips: [
      "Bookmark EraOGames: Save the site to your home screen or bookmarks bar for instant access.",
      "Use Dark Mode: Switch the header theme toggle for comfortable night-time gaming."
    ],
    faqs: [
      { q: "How often are new games added to EraOGames?", a: "Our editorial team curates and adds fresh high-quality games weekly." },
      { q: "Are all games on EraOGames completely free?", a: "Yes, 100% free with no hidden fees or subscriptions." }
    ]
  }
};
