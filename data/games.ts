import type { Game } from "@/types";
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
