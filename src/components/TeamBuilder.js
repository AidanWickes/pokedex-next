"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import TradingCard from "@/components/TradingCard";
import TypeBadge from "@/components/TypeBadge";
import { counters, watchOut } from "@/lib/counters";
import {
  MOVE_SLOTS,
  movesFor,
  parseTeamMoves,
  parseTeamParam,
  teamReport,
  typesFor,
} from "@/lib/games";
import { dexNumber, displayName, filterPokemon } from "@/lib/pokemon";
import {
  TEAM_SIZE,
  setTeam,
  useGame,
  useTeam,
  useTeamMoves,
} from "@/lib/useGame";

const note = "mt-1 text-sm text-board-deep/80";
const rule = "border-t-2 border-dashed border-board/20 p-6 sm:p-10";
const pill =
  "inline-flex items-center rounded-full bg-board/[0.08] px-3.5 py-1.5 text-sm font-semibold transition-colors hover:bg-board/[0.14] coarse:min-h-11";
const textLink =
  "rounded px-2 py-2 text-sm font-semibold underline decoration-board/30 underline-offset-4 hover:decoration-board coarse:min-h-11";

const GROUPS = ["By level", "By machine", "Egg moves", "Move tutors"];

// Each species' moves.json (see its route), fetched once per page load; null if it failed.
const learnsets = new Map();
function loadLearnset(id) {
  if (!learnsets.has(id))
    learnsets.set(
      id,
      fetch(`/pokemon/${id}/moves.json`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null),
    );
  return learnsets.get(id);
}

// Drops a shared team (?team=) from the URL. With null state Next keeps its own history
// state and useSearchParams follows; passing Next's state would skip that.
function leaveShared() {
  const url = new URL(window.location.href);
  url.searchParams.delete("team");
  window.history.replaceState(null, "", url);
}

// The page is static, so a share link (?game=&team=) is only known in the browser.
// Prerender the player's own team, then swap in the URL-aware builder.
export default function TeamBuilder(props) {
  return (
    <Suspense fallback={<Builder {...props} />}>
      <BuilderFromUrl {...props} />
    </Suspense>
  );
}

function BuilderFromUrl(props) {
  const params = useSearchParams();
  // The link's game, kept from arrival: GamePicker rewrites ?game= when the player switches.
  const [linkGame] = useState(() => params.get("game"));
  return (
    <Builder {...props} linkGame={linkGame} linkTeam={params.get("team")} />
  );
}

// Up to six Pokémon for the player's game, with what threatens the team and what it can hit
// hard, by that game's type chart. `charts` holds every generation's chart. A shared team
// from a link is shown instead, read-only, until the player replaces theirs or goes back.
function Builder({ pokemon, charts, linkGame, linkTeam }) {
  const game = useGame();
  const own = useTeam(game.id);
  const ownMoves = useTeamMoves(game.id);
  const shared =
    linkGame === game.id && parseTeamParam(linkTeam, pokemon, game.id);
  const team = shared || own;
  const named = shared ? parseTeamMoves(linkTeam) : ownMoves;
  const [learn, setLearn] = useState({}); // { [id]: moves.json, or null if it failed }
  useEffect(() => {
    for (const id of team)
      if (!(id in learn))
        loadLearnset(id).then((data) =>
          setLearn((l) => ({ ...l, [id]: data })),
        );
  }, [team, learn]);
  // Picked move rows ([slug, name, type, damaging]); null while loading or without move data.
  const picked = (id) => movesFor(learn[id], game.id, named[id]);
  const slugsOf = (id) => picked(id)?.map((r) => r[0]) ?? named[id] ?? [];
  const [query, setQuery] = useState("");
  const [copy, setCopy] = useState(null); // { path, ok } after "Share team"
  const path = `/team?game=${game.id}&team=${team
    .map((id) => [id, ...slugsOf(id)].join("."))
    .join(",")}`;
  const copied = copy?.path === path && copy;
  const byId = useMemo(() => new Map(pokemon.map((p) => [p.id, p])), [pokemon]);
  const members = team.map((id) => byId.get(id)).filter(Boolean);
  const save = (ids, moves) => setTeam(game.id, ids, moves);
  const full = members.length >= TEAM_SIZE;
  const results = query.trim()
    ? filterPokemon(pokemon, query)
        .filter((p) => !p.missingIn.includes(game.id) && !team.includes(p.id))
        .slice(0, 8)
    : [];
  const report =
    members.length > 0 &&
    teamReport(
      members.map((m) => typesFor(m, game.gen)),
      members.map((m) => {
        const types = (picked(m.id) ?? []).filter((r) => r[3]).map((r) => r[2]);
        return types.length ? [...new Set(types)] : typesFor(m, game.gen);
      }),
      charts[game.gen],
    );
  const counter =
    report &&
    counters(report.threats, pokemon, { team, game, chart: charts[game.gen] });

  return (
    <div className="album-page mt-6 overflow-hidden rounded-[26px] bg-page shadow-[0_24px_40px_-24px_rgb(0_0_0/0.55)]">
      <header className="bg-sun px-6 py-4 sm:px-10 sm:py-5">
        <h1 className="font-display text-4xl sm:text-6xl">Your team</h1>
      </header>

      <section aria-labelledby="members" className="p-6 sm:p-10">
        <h2 id="members" className="font-display text-2xl">
          {shared ? `A shared team for ${game.name}` : `For ${game.name}`}
        </h2>
        <p className={note}>
          {shared
            ? "Someone shared this team with you. Your own team stays as it is unless you replace it."
            : `Up to ${TEAM_SIZE} Pokémon, saved in this browser for each game.`}
        </p>
        {shared ? (
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
            <button
              type="button"
              onClick={() => {
                save(
                  shared,
                  Object.fromEntries(shared.map((id) => [id, slugsOf(id)])),
                );
                leaveShared();
              }}
              className={pill}
            >
              Replace my team with this one
            </button>
            <button type="button" onClick={leaveShared} className={textLink}>
              Back to my team
            </button>
          </div>
        ) : (
          members.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(location.origin + path);
                    setCopy({ path, ok: true });
                  } catch {
                    setCopy({ path, ok: false }); // no clipboard: show the link to copy by hand
                  }
                }}
                className={pill}
              >
                Share team
              </button>
              <p aria-live="polite" className="text-sm">
                {copied &&
                  (copied.ok ? "Link copied" : "Copy the link below to share")}
              </p>
              {copied && !copied.ok && (
                <input
                  readOnly
                  aria-label="Link to this team"
                  value={location.origin + path}
                  onFocus={(e) => e.target.select()}
                  className="h-11 w-full max-w-md rounded-full border-2 border-board/20 bg-white px-4 text-sm outline-none focus-visible:border-board"
                />
              )}
            </div>
          )
        )}
        <ol className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: TEAM_SIZE }, (_, i) => {
            const m = members[i];
            return m ? (
              <li key={m.id} className="flex flex-col items-center gap-1">
                <div className="w-full flex-1">
                  <TradingCard
                    pokemon={m}
                    size="xs"
                    href={`/pokemon/${m.id}`}
                  />
                </div>
                {!shared && (
                  <button
                    type="button"
                    onClick={() => save(team.filter((id) => id !== m.id))}
                    aria-label={`Remove ${m.name}`}
                    className={textLink}
                  >
                    Remove
                  </button>
                )}
              </li>
            ) : (
              <li
                key={`empty-${i}`}
                className="flex aspect-[3/4] items-center justify-center rounded-2xl border-2 border-dashed border-board/25 text-sm text-board-deep/70"
              >
                Empty
              </li>
            );
          })}
        </ol>

        <div className="mt-8 max-w-md">
          {shared ? null : full ? (
            <p className="text-sm">
              Your team is full. Remove one to add another.
            </p>
          ) : (
            <>
              <label htmlFor="team-search" className="font-semibold">
                Add a Pokémon
              </label>
              <input
                id="team-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Name or number"
                autoComplete="off"
                className="search-field mt-2 h-11 w-full rounded-full border-2 border-board/20 bg-white px-4 text-base caret-board outline-none placeholder:text-board-deep/70 focus-visible:border-board"
              />
              {query.trim() &&
                (results.length ? (
                  <ul className="mt-2 divide-y divide-board/10">
                    {results.map((p) => (
                      <li key={p.id}>
                        <button
                          type="button"
                          onClick={() => {
                            save([...team, p.id]);
                            setQuery("");
                          }}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left hover:bg-board/[0.06] coarse:min-h-11"
                        >
                          <span>
                            <span className="text-sm tabular-nums text-board-deep/80">
                              {dexNumber(p.id)}
                            </span>{" "}
                            <span className="font-semibold">{p.name}</span>
                          </span>
                          <span className="flex shrink-0 gap-1">
                            {typesFor(p, game.gen).map((t) => (
                              <TypeBadge key={t} type={t} />
                            ))}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-board-deep/80">
                    No Pokémon in {game.name} match “{query.trim()}”.
                  </p>
                ))}
            </>
          )}
        </div>
      </section>

      {members.length > 0 && (
        <section aria-labelledby="moves" className={rule}>
          <h2 id="moves" className="font-display text-2xl">
            Moves
          </h2>
          <p className={note}>
            {shared
              ? "The moves picked for this team, used for Coverage."
              : `Up to ${MOVE_SLOTS} moves each from what it learns in ${game.name}, used for Coverage.`}
          </p>
          <ul className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {members.map((m) => (
              <li key={m.id}>
                <MemberMoves
                  member={m}
                  game={game}
                  learn={learn[m.id]}
                  picks={picked(m.id)}
                  onPick={
                    !shared &&
                    ((slot, slug) => {
                      const next = [...slugsOf(m.id)];
                      next[slot] = slug;
                      save(team, { ...ownMoves, [m.id]: next.filter(Boolean) });
                    })
                  }
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {report && (
        <>
          <WeakSpots threats={report.threats} game={game} />

          <section aria-labelledby="counters" className={rule}>
            <h2 id="counters" className="font-display text-2xl">
              Counters
            </h2>
            <p id="counters-note" className={note}>
              {!counter.length
                ? "Nothing is marked Watch out, so your team needs no counters."
                : `Pokémon in ${game.name} that take less from each Watch out type, adding the fewest new weak spots. Legendaries come last.${
                    shared
                      ? " Replace your team with this one to add them."
                      : full
                        ? " Your team is full: remove one to add a counter."
                        : ""
                  }`}
            </p>
            {counter.length > 0 && (
              <div className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                {counter.map(({ type, picks }) => (
                  <div key={type}>
                    <h3 className="flex items-center gap-2 font-semibold">
                      Against <TypeBadge type={type} />
                    </h3>
                    {picks.length ? (
                      <ul className="mt-2 divide-y divide-board/10">
                        {picks.map(({ card, types, x }) => (
                          <li
                            key={card.id}
                            className="flex items-center justify-between gap-3 py-2"
                          >
                            <span className="min-w-0">
                              <span className="font-semibold">{card.name}</span>{" "}
                              <span className="text-xs text-board-deep/80">
                                {x === 0
                                  ? "Immune"
                                  : `Takes ×${x === 0.25 ? "¼" : "½"}`}
                              </span>
                              <span className="mt-1 flex flex-wrap gap-1">
                                {types.map((t) => (
                                  <TypeBadge key={t} type={t} />
                                ))}
                              </span>
                            </span>
                            {!shared && (
                              <button
                                type="button"
                                disabled={full}
                                aria-describedby={
                                  full ? "counters-note" : undefined
                                }
                                aria-label={`Add ${card.name}`}
                                onClick={() => save([...team, card.id])}
                                className={`${pill} shrink-0 disabled:cursor-not-allowed disabled:bg-transparent disabled:text-board-deep/70`}
                              >
                                Add
                              </button>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className={note}>
                        No Pokémon in {game.name} take less from it.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          <section aria-labelledby="coverage" className={rule}>
            <h2 id="coverage" className="font-display text-2xl">
              Coverage
            </h2>
            <p className={note}>
              Types your team hits super-effectively. Based on the moves{" "}
              {shared ? "picked for this team" : "you picked"}; members without
              damaging moves count their own types.
            </p>
            <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-[8rem_1fr]">
              {[
                [
                  "Hits hard",
                  report.coverage.filter((c) => c.by),
                  "Nothing yet",
                ],
                [
                  "No answer to",
                  report.coverage.filter((c) => !c.by),
                  "Nothing: every type is covered",
                ],
              ].map(([label, list, empty]) => (
                <div key={label} className="contents">
                  <dt className="pt-1 text-sm font-semibold">{label}</dt>
                  <dd className="-mt-3 flex flex-wrap gap-2 sm:mt-0">
                    {list.length ? (
                      list.map(({ type }) => (
                        <TypeBadge key={type} type={type} />
                      ))
                    ) : (
                      <span className="pt-1 text-sm text-board-deep/80">
                        {empty}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </>
      )}
    </div>
  );
}

// One member's moves: up to MOVE_SLOTS selects (one more than it has picked), grouped by how
// it learns each move, or the shared picks read-only when `onPick` is false.
// The split: a type matters if at least one member is weak to it (every Watch out type is).
// Types nobody is weak to only need a plan if the player is curious, so they fold behind a
// <details> pill. It stays one table: the folded rows are hidden until the details opens
// (via :has), so screen readers get the same headers and order either way.
function WeakSpots({ threats, game }) {
  const shown = threats.filter((t) => t.weak > 0);
  const rows = [...shown, ...threats.filter((t) => t.weak === 0)];
  const folded = rows.length - shown.length;
  const unfold = "hidden group-has-[details[open]]/weak:table-row";
  return (
    <section aria-labelledby="weak-spots" className={`group/weak ${rule}`}>
      <h2 id="weak-spots" className="font-display text-2xl">
        Weak spots
      </h2>
      <p className={note}>
        {shown.length
          ? `Attacking types in ${game.name} that hit at least one of your team hard, worst first: how many take extra damage (weak) or less (resist).`
          : `None of your team is weak to any attacking type in ${game.name}.`}
      </p>
      <table
        className={`mt-5 w-full max-w-xl text-sm ${shown.length ? "" : "hidden group-has-[details[open]]/weak:table"}`}
      >
        <thead>
          <tr className="border-b-2 border-dashed border-board/20 text-left text-xs text-board-deep/80">
            <th className="py-1.5 pr-2 font-semibold">Attacking type</th>
            <th className="py-1.5 pr-2 text-right font-semibold">Weak</th>
            <th className="py-1.5 pr-2 text-right font-semibold">Resist</th>
            <th className="py-1.5 pl-4">
              <span className="sr-only">Warning</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-board/10">
          {rows.map(({ type, weak, resist }) => (
            <tr key={type} className={weak ? undefined : unfold}>
              <td className="py-1.5 pr-2">
                <TypeBadge type={type} />
              </td>
              <td className="py-1.5 pr-2 text-right font-semibold tabular-nums">
                {weak}
              </td>
              <td className="py-1.5 pr-2 text-right tabular-nums">{resist}</td>
              <td className="py-1.5 pl-4">
                {watchOut({ weak, resist }) && (
                  <span className="rounded-full bg-board-deep px-2.5 py-0.5 text-xs font-semibold text-white">
                    Watch out
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {folded > 0 && (
        <details className="group">
          <summary className="mt-3 inline-flex cursor-pointer list-none items-center gap-1.5 rounded-full bg-board/[0.06] px-3.5 py-1.5 text-sm font-semibold hover:bg-board/10 coarse:min-h-11">
            <span className="group-open:hidden">
              {shown.length
                ? `Show ${folded} types none are weak to`
                : `Show all ${folded} types`}
            </span>
            <span className="hidden group-open:inline">
              {shown.length ? "Show fewer types" : "Hide types"}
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
        </details>
      )}
    </section>
  );
}

function MemberMoves({ member, game, learn, picks, onPick }) {
  const groups = learn?.games[game.id];
  return (
    <>
      <h3 className="font-semibold">{member.name}</h3>
      {learn === undefined ? (
        <p className={note}>Loading its moves…</p>
      ) : !picks ? (
        <p className={note}>
          {learn === null
            ? "Its moves couldn’t be loaded"
            : `PokeAPI doesn’t have move data for ${member.name} in ${game.name} yet`}
          , so Coverage counts its own types.
        </p>
      ) : !onPick ? (
        picks.length ? (
          <ul className="mt-2 space-y-1.5">
            {picks.map(([slug, name, type]) => (
              <li key={slug} className="flex items-center gap-2 text-sm">
                <TypeBadge type={type} />
                {name}
              </li>
            ))}
          </ul>
        ) : (
          <p className={note}>
            No moves picked, so Coverage counts its own types.
          </p>
        )
      ) : (
        <div className="mt-2 space-y-2">
          {Array.from(
            { length: Math.min(picks.length + 1, MOVE_SLOTS) },
            (_, slot) => (
              <div key={slot} className="relative">
                <select
                  aria-label={`Move ${slot + 1} for ${member.name}`}
                  value={picks[slot]?.[0] ?? ""}
                  onChange={(e) => onPick(slot, e.target.value)}
                  className="h-11 w-full cursor-pointer appearance-none truncate rounded-full border-2 border-board/20 bg-white pl-4 pr-9 text-sm font-semibold text-board-deep outline-none focus-visible:border-board"
                >
                  <option value="">
                    {slot < picks.length ? "No move" : "Pick a move"}
                  </option>
                  {groups.map(
                    (rows, g) =>
                      rows.length > 0 && (
                        <optgroup key={g} label={GROUPS[g]}>
                          {rows.map((i) => {
                            const [slug, name, type] = learn.moves[i];
                            return (
                              <option
                                key={slug}
                                value={slug}
                                disabled={picks.some(
                                  (p, j) => j !== slot && p[0] === slug,
                                )}
                              >
                                {name} ({displayName(type)})
                              </option>
                            );
                          })}
                        </optgroup>
                      ),
                  )}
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
            ),
          )}
        </div>
      )}
    </>
  );
}
