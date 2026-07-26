import type { Game } from "@/types";
import GameCard from "./GameCard";

interface GameGridProps {
  games: readonly Game[];
}

export default function GameGrid({ games }: GameGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 w-full">
      {games.map((game, index) => (
        <div key={game.id} className="w-full aspect-[4/3] min-h-0">
          <GameCard game={game} index={index} />
        </div>
      ))}
    </div>
  );
}
