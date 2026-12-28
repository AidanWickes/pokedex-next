"use client";

import { useState } from "react";
import TypeBadge from "@/components/TypeBadge";
import { useGame } from "@/lib/useGame";

// The moves this Pokémon learns in the player's game, as that game had them (power,
// type and physical/special can differ between games). Data shape: see getMoves.
export default function Moves({ moves, byGame, missingIn }) {
  const game = useGame();
  const set = byGame[game.id];
  // Not in this game and no moves for it: GameNotice already says so.
  if (set.status === "no-data" && missingIn.includes(game.id)) return null;
  const machines = set.machine?.map(([, label]) => label) ?? [];
  const kinds = ["TM", "HM", "TR"].filter((k) =>
    machines.some((m) => m?.startsWith(k)),
  );
  const groups =
    set.status === "found"
      ? [
          {
            key: "level",
            title: "By level",
            head: "Lv",
            rows: set.level,
            label: (lv) => (lv === 0 ? "Evo" : lv),
            shown: 30,
          },
          {
            key: "machine",
            title: kinds.length ? `By ${kinds.join(" & ")}` : "By machine",
            head: "No.",
            rows: set.machine,
            label: (m) => m ?? "–",
            shown: 12,
          },
          { key: "egg", title: "Egg moves", rows: set.egg, shown: 8 },
          { key: "tutor", title: "Move tutors", rows: set.tutor, shown: 8 },
        ].filter((g) => g.rows.length)
      : [];

  return (
    <section
      aria-labelledby="moves"
      className="border-t-2 border-dashed border-board/20 px-6 py-8 sm:px-10 md:col-span-2"
    >
      <h2 id="moves" className="font-display text-2xl">
        Moves it learns
      </h2>
      {set.status === "no-data" ? (
        <p className="mt-2 text-board-deep/80">
          PokeAPI doesn’t have move data for {game.name} yet.
        </p>
      ) : (
        <>
          <p className="mt-1 text-sm text-board-deep/80">
            In {game.name}, with power, accuracy and PP as they are in that
            game.
            {set.level.some(([, lv]) => lv === 0) &&
              " “Evo” means it learns the move on evolving."}
          </p>
          <div className="mt-5 grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-2">
            {groups.map((g) => (
              <MoveTable key={`${game.id}-${g.key}`} group={g} moves={moves} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function MoveTable({ group, moves }) {
  const [all, setAll] = useState(false);
  const rows = all ? group.rows : group.rows.slice(0, group.shown);
  return (
    <div>
      <h3 className="font-semibold">{group.title}</h3>
      {/* Phones fold the type in under the name; a table that still can't fit scrolls here. */}
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-dashed border-board/20 text-left text-xs text-board-deep/80">
              {group.head && (
                <th className="py-1.5 pr-1.5 font-semibold sm:pr-2">
                  {group.head}
                </th>
              )}
              <th className="py-1.5 pr-1.5 font-semibold sm:pr-2">Move</th>
              <th className="hidden py-1.5 pr-1.5 font-semibold sm:table-cell sm:pr-2">
                Type
              </th>
              <th className="py-1.5 pr-1.5 text-right font-semibold sm:pr-2">
                Power
              </th>
              <th className="py-1.5 pr-1.5 text-right font-semibold sm:pr-2">
                <abbr title="Accuracy" className="no-underline">
                  Acc.
                </abbr>
              </th>
              <th className="py-1.5 text-right font-semibold">PP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-board/10">
            {rows.map(([key, at], i) => {
              const m = moves[key];
              return (
                <tr key={`${key}-${i}`}>
                  {group.head && (
                    <td className="py-1.5 pr-1.5 tabular-nums sm:pr-2">
                      {group.label(at)}
                    </td>
                  )}
                  <td className="py-1.5 pr-1.5 sm:pr-2">
                    <span className="font-semibold">{m.name}</span>
                    <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs capitalize text-board-deep/80">
                      <span className="sm:hidden">
                        <TypeBadge type={m.type} />
                      </span>
                      {m.category}
                    </span>
                  </td>
                  <td className="hidden py-1.5 pr-1.5 sm:table-cell sm:pr-2">
                    <TypeBadge type={m.type} />
                  </td>
                  <td className="py-1.5 pr-1.5 text-right tabular-nums sm:pr-2">
                    {m.power ?? "–"}
                  </td>
                  <td className="py-1.5 pr-1.5 text-right tabular-nums sm:pr-2">
                    {m.accuracy ?? "–"}
                  </td>
                  <td className="py-1.5 text-right tabular-nums">{m.pp}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {group.rows.length > group.shown && (
        <button
          type="button"
          onClick={() => setAll(!all)}
          aria-expanded={all}
          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-board/[0.06] px-3.5 py-1.5 text-sm font-semibold hover:bg-board/10 coarse:min-h-11"
        >
          {all ? "Show fewer" : `Show all ${group.rows.length}`}
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`size-4 transition-transform ${all ? "rotate-180" : ""}`}
          >
            <path d="m5 7.5 5 5-5 5" transform="rotate(90 10 10)" />
          </svg>
        </button>
      )}
    </div>
  );
}
