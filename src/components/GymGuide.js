"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import TradingCard from "@/components/TradingCard";
import TypeBadge from "@/components/TypeBadge";
import { statsFor, typesFor } from "@/lib/games";
import { GYMS, NO_GYMS } from "@/lib/gyms";
import { rank, setup, verdict } from "@/lib/gymplan";
import { displayName } from "@/lib/pokemon";
import { setTeam, useGame, useTeam } from "@/lib/useGame";

const note = "mt-1 text-sm text-board-deep/80";
const heading = "mt-6 font-semibold";
const grid = "mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6";
const pill =
  "inline-flex items-center rounded-full bg-board/[0.08] px-3.5 py-1.5 text-sm font-semibold transition-colors hover:bg-board/[0.14] coarse:min-h-11";
const textLink =
  "rounded px-2 py-2 text-sm font-semibold underline decoration-board/30 underline-offset-4 hover:decoration-board coarse:min-h-11";
const list = (items) =>
  new Intl.ListFormat("en", { type: "conjunction" }).format(items);
const typeList = (types) => list(types.map(displayName));
// Ultra Beasts and paradox Pokémon: not legendary by PokeAPI's flags, but as hard to come by.
const RARE = [
  [793, 799],
  [803, 806],
  [984, 995],
  [1005, 1006],
  [1009, 1010],
  [1020, 1023],
];
const rare = (id) => RARE.some(([a, b]) => id >= a && id <= b);

// Each gym leader of the player's game in order, their team, a setup that matches up well by
// type (from rank/setup in gymplan.js) and how the player's saved team fares. `charts` holds
// every generation's type chart.
export default function GymGuide({ pokemon, charts }) {
  const game = useGame();
  const team = useTeam(game.id);
  const byId = useMemo(() => new Map(pokemon.map((p) => [p.id, p])), [pokemon]);
  // Anything in the game but legendary, mythical and rare Pokémon, which few players have early on.
  const candidates = useMemo(
    () =>
      pokemon
        .filter(
          (p) => !p.rarity && !rare(p.id) && !p.missingIn.includes(game.id),
        )
        .map((p) => ({
          id: p.id,
          types: typesFor(p, game.gen),
          bst: statsFor(p, game.gen).reduce((sum, [, v]) => sum + v, 0),
        })),
    [pokemon, game],
  );
  const members = team.map((id) => byId.get(id)).filter(Boolean);
  const data = GYMS[game.id];

  return (
    <div className="album-page mt-6 overflow-hidden rounded-[26px] bg-page shadow-[0_24px_40px_-24px_rgb(0_0_0/0.55)]">
      <header className="bg-sun px-6 py-4 sm:px-10 sm:py-5">
        <h1 className="font-display text-4xl sm:text-6xl">Gym guide</h1>
      </header>

      <section aria-labelledby="for-game" className="p-6 sm:p-10">
        <h2 id="for-game" className="font-display text-2xl">
          For {game.name}
        </h2>
        {data ? (
          <>
            <p className={`${note} max-w-prose`}>
              Each leader’s team at your first battle, and up to six Pokémon
              that match up well by type: they resist the leader’s types or hit
              their Pokémon super-effectively. Picks come from anywhere in{" "}
              {game.name}, leaving out legendary, mythical, Ultra Beast and
              paradox Pokémon. The guide doesn’t know how far you’ve got, so
              open a pick to see where to find it.
            </p>
            {data.note && <p className={note}>{data.note}</p>}
            <p className={note}>
              {members.length ? (
                "Each gym also shows how your saved team matches up."
              ) : (
                <>
                  Save a team on{" "}
                  <Link
                    href="/team"
                    className="font-semibold text-board-deep underline decoration-board/30 underline-offset-4 hover:decoration-board"
                  >
                    Your team
                  </Link>{" "}
                  to see how it matches up.
                </>
              )}
            </p>
          </>
        ) : (
          <p className="mt-1">
            {NO_GYMS[game.id] ??
              `Gym data for ${game.name} isn’t in this guide yet.`}
          </p>
        )}
      </section>

      {data?.gyms.map((gym, i) =>
        [gym]
          .flat()
          .map((leader, j) => (
            <Gym
              key={`${game.id}-${i}-${j}`}
              n={i + 1}
              gym={leader}
              open={i === 0}
              game={game}
              chart={charts[game.gen]}
              byId={byId}
              candidates={candidates}
              team={team}
              members={members}
            />
          )),
      )}
    </div>
  );
}

function Gym({ n, gym, open, game, chart, byId, candidates, team, members }) {
  // The leader's Pokémon's types in this game, and the setup that answers them.
  const { foes, picks } = useMemo(() => {
    const foes = gym.team.map(
      ([id, , form]) => form?.types ?? typesFor(byId.get(id), game.gen),
    );
    return { foes, picks: setup(foes, rank(foes, candidates, chart)) };
  }, [gym, game.gen, byId, candidates, chart]);
  const names = (indexes) =>
    list([...new Set(indexes.map((i) => byId.get(gym.team[i][0]).name))]);

  return (
    <details
      open={open}
      className="group border-t-2 border-dashed border-board/20"
    >
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-3 gap-y-2 px-6 py-5 hover:bg-board/[0.03] sm:px-10 coarse:min-h-11">
        <h2 className="font-display text-2xl">
          Gym {n}: {gym.leader}
        </h2>
        {gym.type && <TypeBadge type={gym.type} />}
        <span className="text-sm text-board-deep/80">
          {gym.city}
          {gym.badge && `, ${gym.badge}`}
        </span>
        {gym.only && (
          <span className="rounded-full bg-board/[0.06] px-2.5 py-0.5 text-xs font-semibold">
            {gym.only} only
          </span>
        )}
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ml-auto size-5 text-board transition-transform group-open:rotate-180 motion-reduce:transition-none"
        >
          <path d="m5 7.5 5 5 5-5" />
        </svg>
      </summary>

      <div className="px-6 pb-8 sm:px-10">
        {gym.note && <p className="-mt-2 mb-4 text-sm">{gym.note}.</p>}

        <h3 className="font-semibold">Their team</h3>
        <ol className={grid}>
          {gym.team.map(([id, level, form], k) => (
            <li key={k} className="flex flex-col items-center gap-1">
              <div className="w-full flex-1">
                <TradingCard
                  pokemon={byId.get(id)}
                  size="xs"
                  href={`/pokemon/${id}`}
                  morph={false}
                />
              </div>
              <span className="font-display tabular-nums text-board/80">
                Lv {level}
              </span>
              {form && (
                <span className="text-center text-xs font-semibold">
                  {form.label}
                </span>
              )}
            </li>
          ))}
        </ol>

        <h3 className={heading}>What to bring</h3>
        <p className={note}>By type, from anywhere in {game.name}.</p>
        <ol className={grid}>
          {picks.map((p) => (
            <li key={p.id} className="flex flex-col items-center gap-1">
              <div className="w-full flex-1">
                <TradingCard
                  pokemon={byId.get(p.id)}
                  size="xs"
                  href={`/pokemon/${p.id}`}
                  morph={false}
                />
              </div>
              <span className="text-center text-xs text-board-deep/80">
                Hits {p.hits.length} of {foes.length} hard
                {p.resists.length > 0 && (
                  <>
                    <br />
                    Resists {typeList(p.resists)}
                  </>
                )}
              </span>
            </li>
          ))}
        </ol>
        {picks.length > 0 && (
          <UseSetup ids={picks.map((p) => p.id)} game={game} team={team} />
        )}

        {members.length > 0 && (
          <>
            <h3 className={heading}>Your team</h3>
            <ul className="mt-2 divide-y divide-board/10">
              {members.map((m) => {
                const v = verdict(typesFor(m, game.gen), foes, chart);
                return (
                  <li
                    key={m.id}
                    className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2"
                  >
                    <Link
                      href={`/pokemon/${m.id}`}
                      className="font-semibold underline decoration-board/30 underline-offset-4 hover:decoration-board"
                    >
                      {m.name}
                    </Link>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        v.verdict === "risky"
                          ? "bg-board-deep text-white"
                          : v.verdict === "good"
                            ? "bg-board/[0.12]"
                            : "bg-board/[0.04]"
                      }`}
                    >
                      {v.verdict === "risky"
                        ? "Risky"
                        : v.verdict === "good"
                          ? "Good match"
                          : "Neutral"}
                    </span>
                    <span className="text-sm text-board-deep/80">
                      {v.verdict === "risky"
                        ? `Weak to ${typeList(v.weakTo)}${v.hits.length ? `, but hits ${names(v.hits)} hard` : ""}`
                        : v.verdict === "good"
                          ? `Hits ${names(v.hits)} hard`
                          : "No big edge either way"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </details>
  );
}

// Saves a setup as the player's team for the game, asking first if that replaces a team.
function UseSetup({ ids, game, team }) {
  const [asking, setAsking] = useState(false);
  const save = () => {
    setTeam(game.id, ids);
    setAsking(false);
  };
  return (
    <div
      aria-live="polite"
      className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2"
    >
      {ids.join() === team.join() ? (
        <p className="text-sm">
          This setup is your team.{" "}
          <Link href="/team" className={textLink}>
            See your team
          </Link>
        </p>
      ) : asking ? (
        <>
          <p className="text-sm font-semibold">
            Replace your {team.length} saved Pokémon with this setup?
          </p>
          <button type="button" onClick={save} className={pill}>
            Yes, replace my team
          </button>
          <button
            type="button"
            autoFocus
            onClick={() => setAsking(false)}
            className={textLink}
          >
            Cancel
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => (team.length ? setAsking(true) : save())}
          className={pill}
        >
          Use this setup as my team
        </button>
      )}
    </div>
  );
}
