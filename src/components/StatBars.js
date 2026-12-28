"use client";

import { statsFor, typesFor } from "@/lib/games";
import { typeStyle } from "@/lib/pokemon";
import { useGame } from "@/lib/useGame";

const STAT_MAX = 255; // highest possible base stat
const LABELS = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
  special: "Special",
};

// Base stats as the player's game has them (Gen 1's single Special, later stat changes),
// as printed bars inked in the Pokémon's first type there (Clefairy is Normal in Red & Blue).
export default function StatBars({ pokemon }) {
  const { gen } = useGame();
  const tone = typeStyle(typesFor(pokemon, gen)[0]);
  const stats = statsFor(pokemon, gen);
  return (
    <dl className="mt-3 space-y-2.5">
      {stats.map(([name, value]) => (
        <div
          key={name}
          className="grid grid-cols-[4.5rem_2.25rem_1fr] items-center gap-3"
        >
          <dt className="text-sm text-board-deep/80">{LABELS[name] ?? name}</dt>
          <dd className="text-right text-sm font-semibold tabular-nums">
            {value}
          </dd>
          {/* A printed bar: dot-screened ink inside a dashed outline. */}
          <dd
            aria-hidden="true"
            className="h-4 rounded-full border-2 border-dashed border-board/20 p-0.5"
          >
            <div
              className={`relative h-full overflow-hidden rounded-full ${tone.solid}`}
              style={{ width: `${(value / STAT_MAX) * 100}%` }}
            >
              <span className="ben-day absolute inset-0" />
            </div>
          </dd>
        </div>
      ))}
      <div className="grid grid-cols-[4.5rem_2.25rem_1fr] items-center gap-3 border-t-2 border-dashed border-board/20 pt-2.5">
        <dt className="text-sm font-semibold">Total</dt>
        <dd className="text-right text-sm font-semibold tabular-nums">
          {stats.reduce((sum, [, v]) => sum + v, 0)}
        </dd>
      </div>
    </dl>
  );
}
