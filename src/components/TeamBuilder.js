"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import TradingCard from "@/components/TradingCard";
import TypeBadge from "@/components/TypeBadge";
import { parseTeamParam, teamReport, typesFor } from "@/lib/games";
import { dexNumber, filterPokemon } from "@/lib/pokemon";
import { TEAM_SIZE, setTeam, useGame, useTeam } from "@/lib/useGame";

const note = "mt-1 text-sm text-board-deep/80";
const rule = "border-t-2 border-dashed border-board/20 p-6 sm:p-10";
const pill =
  "inline-flex items-center rounded-full bg-board/[0.08] px-3.5 py-1.5 text-sm font-semibold transition-colors hover:bg-board/[0.14] coarse:min-h-11";
const textLink =
  "rounded px-2 py-2 text-sm font-semibold underline decoration-board/30 underline-offset-4 hover:decoration-board coarse:min-h-11";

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
  const shared =
    linkGame === game.id && parseTeamParam(linkTeam, pokemon, game.id);
  const team = shared || own;
  const [query, setQuery] = useState("");
  const [copy, setCopy] = useState(null); // { path, ok } after "Share team"
  const path = `/team?game=${game.id}&team=${team.join(",")}`;
  const copied = copy?.path === path && copy;
  const byId = useMemo(() => new Map(pokemon.map((p) => [p.id, p])), [pokemon]);
  const members = team.map((id) => byId.get(id)).filter(Boolean);
  const save = (ids) => setTeam(game.id, ids);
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
      charts[game.gen],
    );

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
                save(shared);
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
                className="search-field mt-2 h-11 w-full rounded-full border-2 border-board/20 bg-white px-4 text-base caret-board outline-none placeholder:text-board-deep/60 focus-visible:border-board"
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

      {report && (
        <>
          <section aria-labelledby="weak-spots" className={rule}>
            <h2 id="weak-spots" className="font-display text-2xl">
              Weak spots
            </h2>
            <p className={note}>
              How many of your team take extra damage (weak) or less (resist)
              from each attacking type in {game.name}, worst first.
            </p>
            <table className="mt-5 w-full max-w-xl text-sm">
              <thead>
                <tr className="border-b-2 border-dashed border-board/20 text-left text-xs text-board-deep/80">
                  <th className="py-1.5 pr-2 font-semibold">Attacking type</th>
                  <th className="py-1.5 pr-2 text-right font-semibold">Weak</th>
                  <th className="py-1.5 pr-2 text-right font-semibold">
                    Resist
                  </th>
                  <th className="py-1.5 pl-4">
                    <span className="sr-only">Warning</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-board/10">
                {report.threats.map(({ type, weak, resist }) => (
                  <tr key={type}>
                    <td className="py-1.5 pr-2">
                      <TypeBadge type={type} />
                    </td>
                    <td className="py-1.5 pr-2 text-right font-semibold tabular-nums">
                      {weak}
                    </td>
                    <td className="py-1.5 pr-2 text-right tabular-nums">
                      {resist}
                    </td>
                    <td className="py-1.5 pl-4">
                      {weak >= 2 && weak > resist && (
                        <span className="rounded-full bg-board-deep px-2.5 py-0.5 text-xs font-semibold text-white">
                          Watch out
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section aria-labelledby="coverage" className={rule}>
            <h2 id="coverage" className="font-display text-2xl">
              Coverage
            </h2>
            <p className={note}>
              Types your team hits super-effectively with moves of its own
              types.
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
