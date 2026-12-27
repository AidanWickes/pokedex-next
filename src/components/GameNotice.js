"use client";

import { useGame } from "@/lib/useGame";

// On a detail page, when this Pokémon isn't in the player's game at all.
// `gen` is the generation it first appeared in: Pokémon never move back to older games.
export default function GameNotice({ missingIn, gen }) {
  const game = useGame();
  if (!missingIn.includes(game.id)) return null;
  return (
    <p className="mb-6 rounded-2xl bg-board/[0.06] px-4 py-3 text-sm text-board-deep">
      <span className="font-semibold">Not in {game.name}.</span>{" "}
      {game.gen < gen
        ? `It first appeared in Generation ${gen}, after this game.`
        : "It isn’t in that game’s Pokédex or found anywhere in it. You may still be able to trade or transfer it in."}
    </p>
  );
}
