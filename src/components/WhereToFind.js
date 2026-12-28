"use client";

import Link from "next/link";
import { pickMethod } from "@/lib/evolution";
import { useGame } from "@/lib/useGame";

const SHOWN = 6; // places listed before the rest fold away

// Where and how to catch this Pokémon in the player's game. `byGame` is precomputed on the
// server for every game; `evolveFrom` ({ id, name, how }, `how` per game as in Evolution)
// is the hint when it isn't in the wild.
export default function WhereToFind({ byGame, evolveFrom, missingIn }) {
  const game = useGame();
  const where = byGame[game.id];
  // Not in this game, so nowhere to find it: GameNotice already says so.
  if (missingIn.includes(game.id)) return null;
  const places = groupByPlace(where.rows ?? []);
  const how = evolveFrom && pickMethod(evolveFrom.how, game.id);

  return (
    <section aria-labelledby="where" className="mt-8">
      <h2 id="where" className="font-display text-2xl">
        Where to find it
      </h2>
      {where.status === "no-data" && (
        <p className="mt-2 text-board-deep/80">
          PokeAPI doesn’t have location data for {game.name} yet.
        </p>
      )}
      {where.status === "none" && (
        <p className="mt-2 text-board-deep/80">
          Not found in the wild in {game.name}.
          {evolveFrom && (
            <>
              {" "}
              Evolve it from{" "}
              <Link
                href={`/pokemon/${evolveFrom.id}`}
                className="font-semibold text-board-deep underline underline-offset-4"
              >
                {evolveFrom.name}
              </Link>
              {how && ` (${how})`}.
            </>
          )}
        </p>
      )}
      {where.status === "found" && (
        <>
          <p className="mt-1 text-sm text-board-deep/80">
            In {game.name}, earliest levels first.
          </p>
          <PlaceList places={places.slice(0, SHOWN)} />
          {places.length > SHOWN && (
            <details className="group">
              <summary className="mt-3 inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full bg-board/[0.06] px-3.5 py-1.5 text-sm font-semibold hover:bg-board/10 coarse:min-h-11">
                <span className="group-open:hidden">
                  Show {places.length - SHOWN} more places
                </span>
                <span className="hidden group-open:inline">
                  Show fewer places
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 transition-transform group-open:rotate-180"
                >
                  <path d="m5 7.5 5 5 5-5" />
                </svg>
              </summary>
              <PlaceList places={places.slice(SHOWN)} />
            </details>
          )}
        </>
      )}
    </section>
  );
}

// "Walking · Lv 3–5 · 5%": parts with a dot between each (hidden from screen readers).
const withDots = (parts) =>
  parts.filter(Boolean).flatMap((part, i) =>
    i
      ? [
          <span key={`dot-${i}`} aria-hidden="true">
            ·
          </span>,
          part,
        ]
      : [part],
  );

function groupByPlace(rows) {
  const places = new Map();
  for (const row of rows)
    places.set(row.place, [...(places.get(row.place) ?? []), row]);
  return [...places];
}

function PlaceList({ places }) {
  return (
    <ul className="mt-3 divide-y-2 divide-dashed divide-board/20 border-y-2 border-dashed border-board/20">
      {places.map(([place, rows]) => (
        <li key={place} className="py-3">
          <p className="font-semibold">{place}</p>
          <ul className="mt-1 space-y-1">
            {rows.map((r, i) => (
              <li
                key={i}
                className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-board-deep/80"
              >
                {withDots([
                  <span key="method" className="font-semibold text-board-deep">
                    {r.method}
                  </span>,
                  <span key="levels" className="tabular-nums">
                    Lv {r.levels}
                  </span>,
                  r.chance != null && (
                    <span key="chance" className="tabular-nums">
                      {r.chance}%
                    </span>
                  ),
                  r.notes.length > 0 && (
                    <span key="notes">{r.notes.join(", ")}</span>
                  ),
                ])}
                {r.only && (
                  <span className="rounded-full bg-board/[0.06] px-2 py-0.5 text-xs font-semibold text-board-deep">
                    {r.only} only
                  </span>
                )}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
