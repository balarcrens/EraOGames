const fs = require('fs');
const path = require('path');

const SID = '7A588';
const BASE_FEED_URL = `https://feeds.gamepix.com/v2/json?sid=${SID}&pagination=96`;
const JSON_OUTPUT_FILE = path.join(__dirname, '../data/games.json');
const TS_OUTPUT_FILE = path.join(__dirname, '../data/games.ts');

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function cleanText(text) {
  if (!text) return "";
  return text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&ldquo;/g, '"')
    .replace(/&rdquo;/g, '"')
    .replace(/&lsquo;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&bull;/g, "•")
    .replace(/&ndash;/g, "-")
    .replace(/&nbsp;/g, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/[\s\n\r]+/g, " ")
    .trim();
}

function mapCategory(feedCategory) {
  const cat = (feedCategory || "").toLowerCase().trim();
  
  if (["action", "shooter", "first-person-shooter", "fighting", "battle", "sniper", "gun", "zombie", "war", "tanks", "gangster", "ninja", "archery", "hunting", "survival"].includes(cat)) {
    return "Action";
  }
  if (["racing", "car", "driving", "dirt-bike", "flight", "skateboard", "airplane", "runner", "parkour"].includes(cat)) {
    return "Racing";
  }
  if (["puzzle", "match-3", "2048", "hidden-object", "memory", "drawing", "trivia", "educational", "math", "brain", "jigsaw-puzzles", "bubble-shooter", "tetris", "jewel", "mahjong", "coloring", "escape", "block", "chess", "checkers", "board", "card", "word"].includes(cat)) {
    return "Puzzle";
  }
  if (["adventure", "platformer", "simulation", "simulator", "farming", "building", "minecraft", "granny", "horror", "scary", "monster", "dinosaur", "animal", "cats", "robots", "anime"].includes(cat)) {
    return "Adventure";
  }
  if (["multiplayer", "two-player", "2-player", "io"].includes(cat)) {
    return "Multiplayer";
  }
  if (["sports", "basketball", "golf", "soccer", "boxing", "bowling", "baseball", "fishing"].includes(cat)) {
    return "Sports";
  }
  
  return "Arcade";
}

async function run() {
  const maxPages = 30; // Fetch top 30 pages of 96 items (~2,880 candidate games)
  let rawItems = [];
  
  console.log(`Starting GamePix feed ingestion (SID: ${SID}). Target max pages: ${maxPages}...`);

  for (let page = 1; page <= maxPages; page++) {
    const feedUrl = `${BASE_FEED_URL}&page=${page}`;
    console.log(`Fetching page ${page}/${maxPages} from GamePix...`);
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);
      const res = await fetch(feedUrl, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!res.ok) {
        console.warn(`⚠️ HTTP status ${res.status} on page ${page}. Stopping pagination.`);
        break;
      }
      const data = await res.json();
      const items = data.items || [];
      if (items.length === 0) {
        console.log(`Page ${page} returned 0 items. Ingestion completed.`);
        break;
      }
      console.log(`Fetched ${items.length} games from page ${page}.`);
      rawItems = rawItems.concat(items);
    } catch (err) {
      console.error(`Error fetching page ${page}:`, err.message);
      break;
    }
  }

  console.log(`Total raw items fetched: ${rawItems.length}. Deduplicating and processing...`);

  const seenIds = new Set();
  const usedSlugs = new Set();
  const mappedGames = [];

  for (const item of rawItems) {
    if (!item.id || !item.title || !item.url) continue;
    if (seenIds.has(item.id)) continue;
    seenIds.add(item.id);

    const title = cleanText(item.title);
    let baseSlug = item.namespace ? slugify(item.namespace) : slugify(title);
    if (!baseSlug) baseSlug = 'game';

    let finalSlug = baseSlug;
    let counter = 2;
    while (usedSlugs.has(finalSlug)) {
      finalSlug = `${baseSlug}-${counter++}`;
    }
    usedSlugs.add(finalSlug);

    const hVal = hash(item.id);
    const qScore = typeof item.quality_score === 'number' ? item.quality_score : 0.85;
    
    // Rating 4.0 - 5.0 range based on quality_score & hash
    const ratingCalc = 4.0 + (qScore * 0.8) + ((hVal % 20) / 100);
    const rating = Number(Math.min(5.0, Math.max(4.0, ratingCalc)).toFixed(1));

    // Plays 15,000 - 500,000 range based on quality score & hash
    const plays = 15000 + Math.round(qScore * 420000) + (hVal % 65000);

    const category = mapCategory(item.category);
    const description = cleanText(item.description || "");

    const mapped = {
      id: String(item.id).trim(),
      title: title,
      slug: finalSlug,
      category: category,
      thumbnail: item.image ? String(item.image).trim() : (item.banner_image ? String(item.banner_image).trim() : ""),
      bannerImage: item.banner_image ? String(item.banner_image).trim() : (item.image ? String(item.image).trim() : ""),
      embedUrl: String(item.url).trim(),
      description: description,
      instructions: "",
      rating: rating,
      plays: plays,
      width: item.width ? String(item.width) : "800",
      height: item.height ? String(item.height) : "600",
      orientation: item.orientation ? String(item.orientation) : "all",
      qualityScore: qScore,
      tags: [category.toLowerCase(), item.category ? cleanText(item.category) : ""].filter(Boolean)
    };

    mappedGames.push(mapped);
  }

  console.log(`Mapped ${mappedGames.length} unique games. Sorting by quality score and plays...`);
  mappedGames.sort((a, b) => (b.qualityScore * 0.7 + b.plays * 0.3) - (a.qualityScore * 0.7 + a.plays * 0.3));

  // Validate top games embed URL responsiveness in parallel batches
  async function validateEmbedUrl(url) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(url, { method: 'GET', signal: controller.signal });
      clearTimeout(timeoutId);
      return res.status === 200;
    } catch (e) {
      return false;
    }
  }

  console.log(`Validating embed URLs for top games batch...`);
  const batchSize = 40;
  const gamesToValidate = mappedGames.slice(0, 300);
  const remainingGames = mappedGames.slice(300);

  const validatedTop = [];
  for (let i = 0; i < gamesToValidate.length; i += batchSize) {
    const batch = gamesToValidate.slice(i, i + batchSize);
    const results = await Promise.all(batch.map(async (g) => {
      const ok = await validateEmbedUrl(g.embedUrl);
      return { game: g, ok };
    }));
    results.forEach(r => {
      if (r.ok) validatedTop.push(r.game);
      else console.log(`❌ Filtered unreachable embed URL: "${r.game.title}" (${r.game.embedUrl})`);
    });
  }

  const finalGames = validatedTop.concat(remainingGames);

  console.log(`Final processed games count: ${finalGames.length}.`);

  console.log(`Writing JSON data to ${JSON_OUTPUT_FILE}...`);
  fs.writeFileSync(JSON_OUTPUT_FILE, JSON.stringify(finalGames, null, 2), 'utf-8');

  const tsContent = `import type { Game } from "@/types";
import gamesJson from "./games.json";

export const categories = [
  { name: "Action" as const },
  { name: "Racing" as const },
  { name: "Puzzle" as const },
  { name: "Adventure" as const },
  { name: "Multiplayer" as const },
  { name: "Sports" as const },
  { name: "Arcade" as const },
];

export const games: Game[] = gamesJson as Game[];
`;

  console.log(`Writing TS wrapper to ${TS_OUTPUT_FILE}...`);
  fs.writeFileSync(TS_OUTPUT_FILE, tsContent, 'utf-8');

  console.log('✅ Ingestion completed successfully!');
}

run();
