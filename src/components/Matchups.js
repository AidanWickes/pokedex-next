"use client";

import TypeBadge from "@/components/TypeBadge";
import { useGame } from "@/lib/useGame";

const times = (x) => `×${{ 0.25: "¼", 0.5: "½" }[x] ?? x}`;

const GROUPS = [
  { key: "weak", label: "Weak to", empty: "Nothing" },
  { key: "resist", label: "Resists", empty: "Nothing" },
  { key: "immune", label: "Immune to", empty: "Nothing" },
];

// What to send out against this Pokémon (and what to avoid), by the type chart of the
// player's game. `byGen` is precomputed for every generation on the server.
export default function Matchups({ byGen }) {
  const game = useGame();
  const matchups = byGen[game.gen];
  return (
    <section
      aria-labelledby="matchups"
      className="mt-8"
    >
      <h2 id="matchups" className="font-display text-2xl">
        Type matchups
      </h2>
      <p className="mt-1 text-sm text-board-deep/80">
        Damage taken from each attacking type in {game.name}.
      </p>
      <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-[7rem_1fr]">
        {GROUPS.map(({ key, label, empty }) => (
          <div key={key} className="contents">
            <dt className="pt-1 text-sm font-semibold">{label}</dt>
            <dd className="-mt-3 flex flex-wrap gap-2 sm:mt-0">
              {matchups[key].length ? (
                matchups[key].map(({ type, x }) => (
                  <span
                    key={type}
                    className="inline-flex items-center gap-1 rounded-full bg-board/[0.06] py-0.5 pl-0.5 pr-2.5"
                  >
                    <TypeBadge type={type} />
                    <span className="font-display text-base tabular-nums">
                      {times(x)}
                    </span>
                  </span>
                ))
              ) : (
                <span className="pt-1 text-sm text-board-deep/80">{empty}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
