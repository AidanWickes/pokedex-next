"use client";

import { useEffect, useRef } from "react";
import { GAMES } from "@/lib/games";
import { setGame, useGame } from "@/lib/useGame";

const GENERATIONS = [...new Set(GAMES.map((g) => g.gen))];

// "Playing [Red & Blue]": everything game-specific (types, matchups) follows this choice.
// The game also lives in the URL (?game=red-blue), so a copied link opens in the same game.
export default function GamePicker({ className = "" }) {
  const game = useGame();
  const opened = useRef(false);
  useEffect(() => {
    const url = new URL(window.location.href);
    const asked = url.searchParams.get("game");
    // On arrival, a game named in the link wins over the one saved in this browser.
    if (!opened.current) {
      opened.current = true;
      // Not compared with `game`: while hydrating it is still the default, not the saved game.
      if (GAMES.some((g) => g.id === asked)) {
        setGame(asked);
        return;
      }
    }
    if (asked !== game.id) {
      url.searchParams.set("game", game.id);
      window.history.replaceState(window.history.state, "", url);
    }
  }, [game.id]);
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <label htmlFor="game" className="text-sm font-semibold text-white/85">
        Playing
      </label>
      <div className="relative min-w-0">
        <select
          id="game"
          value={game.id}
          onChange={(e) => setGame(e.target.value)}
          className="h-10 max-w-[15rem] cursor-pointer appearance-none truncate rounded-full border-0 bg-white pl-4 pr-9 text-sm font-semibold text-board-deep shadow-[0_10px_24px_-12px_rgb(0_0_0/0.5)] [field-sizing:content] sm:max-w-none coarse:h-11"
        >
          {GENERATIONS.map((gen) => (
            <optgroup key={gen} label={`Generation ${gen}`}>
              {GAMES.filter((g) => g.gen === gen).map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-board"
        >
          <path d="m5 7.5 5 5 5-5" />
        </svg>
      </div>
    </div>
  );
}
