"use client";

import Link from "next/link";
import { TEAM_SIZE, setTeam, useGame, useTeam } from "@/lib/useGame";

// Add this Pokémon to (or take it off) the player's team for their game.
export default function TeamButton({ id, missingIn }) {
  const game = useGame();
  const team = useTeam(game.id);
  if (missingIn.includes(game.id)) return null;
  const on = team.includes(id);
  const full = !on && team.length >= TEAM_SIZE;
  return (
    <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
      <button
        type="button"
        disabled={full}
        onClick={() =>
          setTeam(game.id, on ? team.filter((m) => m !== id) : [...team, id])
        }
        className="inline-flex items-center rounded-full bg-board/[0.08] px-3.5 py-1.5 text-sm font-semibold transition-colors hover:bg-board/[0.14] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-board/[0.08] coarse:min-h-11"
      >
        {on
          ? "Remove from team"
          : full
            ? `Team full (${TEAM_SIZE})`
            : "Add to team"}
      </button>
      <Link
        href="/team"
        className="-my-3 rounded py-3 text-sm font-semibold underline decoration-board/30 underline-offset-4 hover:decoration-board"
      >
        {team.length ? `See team (${team.length})` : "Your team"}
      </Link>
    </span>
  );
}
