"use client";

import TradingCard from "@/components/TradingCard";
import { pickMethod } from "@/lib/evolution";
import { dexNumber } from "@/lib/pokemon";
import { useGame } from "@/lib/useGame";

// The evolution line as mini stickers in their own printed slots, each with how it evolves
// in the player's game (`how` is precomputed per game on the server).
export default function Evolution({ stages, currentId }) {
  const game = useGame();
  if (stages.length < 2) return null;

  return (
    <section
      aria-labelledby="evolution"
      className="border-t-2 border-dashed border-board/20 p-6 sm:p-10 md:col-span-2"
    >
      <h2 id="evolution" className="font-display text-2xl">
        Evolution
      </h2>
      <ol className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        {stages.map((stage, i) => (
          <li key={i} className="flex flex-col items-center gap-3 sm:flex-row">
            {i > 0 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="size-6 shrink-0 rotate-90 text-board/70 sm:rotate-0"
              >
                <path
                  d="M7.5 5l5 5-5 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            <ul className="flex flex-wrap justify-center gap-4">
              {stage.map((m) => {
                const current = m.id === currentId;
                return (
                  <li
                    key={m.id}
                    className="flex w-36 shrink-0 flex-col gap-1.5 text-center"
                  >
                    {/* The current Pokémon's name is taken by the big sticker above. */}
                    <div className="slot relative flex flex-col p-1">
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-1.5 font-display text-xs tabular-nums text-board/45"
                      >
                        {dexNumber(m.id)}
                      </span>
                      <TradingCard
                        pokemon={m.card}
                        size="xs"
                        href={current ? undefined : `/pokemon/${m.id}`}
                        morph={!current}
                        current={current}
                      />
                      <p
                        aria-hidden="true"
                        className="pt-1 text-center font-display text-xs tabular-nums text-board/80"
                      >
                        {dexNumber(m.id)}
                      </p>
                    </div>
                    <span className="min-h-4 text-balance text-xs text-board-deep/80">
                      {pickMethod(m.how, game.id)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
