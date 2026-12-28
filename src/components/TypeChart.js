"use client";

import { useState } from "react";
import Matchups from "@/components/Matchups";
import TypeBadge from "@/components/TypeBadge";
import { matchups } from "@/lib/games";
import { typeStyle } from "@/lib/pokemon";
import { EFFECTS, capital, differences, hit, sentence } from "@/lib/typechart";
import { useGame } from "@/lib/useGame";

const note = "mt-1 text-sm text-board-deep/80";
const rule = "border-t-2 border-dashed border-board/20 p-6 sm:p-10";
const select =
  "h-11 w-full cursor-pointer appearance-none truncate rounded-full border-2 border-board/20 bg-white pl-4 pr-9 text-sm font-semibold capitalize text-board-deep outline-none focus-visible:border-board";

// Each effect prints its multiplier on its own ground: sunflower, a board tint, solid navy.
const CELLS = {
  2: ["×2", "bg-sun"],
  0.5: ["×½", "bg-board/[0.12]"],
  0: ["×0", "bg-board-deep text-white"],
};

const KEYS = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
};

function Chevron() {
  return (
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
  );
}

// The chosen game's whole type chart, a defender checker above it, and what has changed
// since. `charts` holds every generation's chart.
export default function TypeChart({ charts }) {
  const game = useGame();
  const chart = charts[game.gen];
  const types = Object.keys(chart);
  const today = charts[Math.max(...Object.keys(charts))];
  const { missing, changed } = differences(chart, today);
  const [picked, setPicked] = useState(["water", "ground"]);
  const defending = [...new Set(picked.filter((t) => t in chart))];
  const [at, setAt] = useState(null); // [row, column] of the hovered or focused cell
  const [r, c] = at ?? [-1, -1];

  const onKeyDown = (e) => {
    const move = KEYS[e.key];
    if (!move || !at) return;
    e.preventDefault();
    const [nr, nc] = [r + move[0], c + move[1]].map((n) =>
      Math.min(Math.max(n, 0), types.length - 1),
    );
    e.currentTarget.querySelector(`[data-cell="${nr}-${nc}"]`)?.focus();
  };

  return (
    <div className="album-page mt-6 overflow-hidden rounded-[26px] bg-page shadow-[0_24px_40px_-24px_rgb(0_0_0/0.55)]">
      <header className="bg-sun px-6 py-4 sm:px-10 sm:py-5">
        <h1 className="font-display text-4xl sm:text-6xl">Type chart</h1>
      </header>

      <section aria-labelledby="defender" className="p-6 sm:p-10">
        <h2 id="defender" className="font-display text-2xl">
          Check a defender
        </h2>
        <p className={note}>Pick one or two types.</p>
        <div className="mt-4 grid max-w-md grid-cols-2 gap-3">
          {[0, 1].map((i) => (
            <div key={i} className="relative">
              <select
                aria-label={i ? "Second type" : "First type"}
                value={defending[i] ?? (i ? "" : types[0])}
                onChange={(e) => setPicked((p) => p.with(i, e.target.value))}
                className={select}
              >
                {i === 1 && <option value="">No second type</option>}
                {types.map((t) => (
                  <option key={t} value={t}>
                    {capital(t)}
                  </option>
                ))}
              </select>
              <Chevron />
            </div>
          ))}
        </div>
        <Matchups
          byGen={{
            [game.gen]: matchups(
              defending.length ? defending : [types[0]],
              chart,
            ),
          }}
        />
      </section>

      <section aria-labelledby="chart" className={rule}>
        <h2 id="chart" className="font-display text-2xl">
          Every matchup
        </h2>
        <p className={note}>
          The type chart in {game.name}. Rows are the attacking move’s type,
          columns the defending Pokémon’s.
        </p>
        {(missing.length > 0 || changed.length > 0) && (
          <ul className="mt-3 space-y-1 text-sm">
            {missing.length > 0 && (
              <li>
                Not in this game yet:{" "}
                {missing
                  .map(capital)
                  .join(", ")
                  .replace(/, ([^,]*)$/, " and $1")}
                .
              </li>
            )}
            {changed.map((d) => (
              <li key={`${d.attacker}-${d.defender}`}>{sentence(d)}</li>
            ))}
          </ul>
        )}
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {[2, 0.5, 0].map((x) => (
            <li key={x} className="flex items-center gap-2">
              <span
                className={`inline-grid size-8 place-items-center rounded font-display text-base ${CELLS[x][1]}`}
              >
                {CELLS[x][0]}
              </span>
              {capital(EFFECTS[x])}
            </li>
          ))}
          <li className="flex items-center gap-2">
            <span className="size-8 rounded border border-board/20" />
            Normal damage
          </li>
        </ul>
        <div className="mt-6 overflow-x-auto">
          <table
            className="border-collapse"
            onMouseLeave={() => setAt(null)}
            onKeyDown={onKeyDown}
          >
            <caption className="sr-only">
              Type chart for {game.name}: attacking types in rows, defending
              types in columns
            </caption>
            <thead>
              <tr>
                <td className="sticky left-0 z-10 bg-page" />
                {types.map((d, j) => (
                  <th
                    key={d}
                    scope="col"
                    className={`px-1 pb-2 align-bottom ${j === c ? "bg-sun" : ""}`}
                  >
                    <span
                      className={`inline-block rotate-180 rounded-full px-1 py-2.5 text-xs font-semibold capitalize text-white [writing-mode:vertical-rl] ${typeStyle(d).solid}`}
                    >
                      {d}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {types.map((a, i) => (
                <tr key={a}>
                  <th
                    scope="row"
                    className={`sticky left-0 z-10 pr-2 text-right ${i === r ? "bg-sun" : "bg-page"}`}
                  >
                    <TypeBadge type={a} />
                  </th>
                  {types.map((d, j) => {
                    const x = hit(chart, a, d);
                    const [text, ground] = CELLS[x] ?? ["", ""];
                    const lit = i === r || j === c;
                    return (
                      <td
                        key={d}
                        data-cell={`${i}-${j}`}
                        tabIndex={(at ? i === r && j === c : !i && !j) ? 0 : -1}
                        onMouseEnter={() => setAt([i, j])}
                        onFocus={() => setAt([i, j])}
                        className={`h-9 min-w-9 border border-board/10 text-center font-display text-base tabular-nums focus-visible:[outline-offset:-3px] ${ground || (lit ? "bg-board/[0.06]" : "")} ${i === r && j === c ? "outline outline-2 -outline-offset-2 outline-board-deep" : ""}`}
                      >
                        <span aria-hidden="true">{text}</span>
                        <span className="sr-only">
                          {capital(a)} against {capital(d)}: {EFFECTS[x]}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-board-deep/80">
          Tab into the chart and use the arrow keys to move between cells.
        </p>
      </section>
    </div>
  );
}
