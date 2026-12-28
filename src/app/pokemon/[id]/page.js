import Link from "next/link";
import { notFound } from "next/navigation";
import BackLink from "@/components/BackLink";
import CryButton from "@/components/CryButton";
import Evolution from "@/components/Evolution";
import GameNotice from "@/components/GameNotice";
import GamePicker from "@/components/GamePicker";
import KeyHint from "@/components/KeyHint";
import KeyboardNav from "@/components/KeyboardNav";
import Matchups from "@/components/Matchups";
import Moves from "@/components/Moves";
import TeamButton from "@/components/TeamButton";
import TradingCard from "@/components/TradingCard";
import WhereToFind from "@/components/WhereToFind";
import {
  PAGE_SIZE,
  cardData,
  dexNumber,
  displayName,
  getAllPokemon,
  getMatchups,
  getMissingIn,
  getMoves,
  getPokemon,
  getSpeciesInfo,
  getWhereToFind,
  typeStyle,
} from "@/lib/pokemon";

const STAT_LABELS = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};
const STAT_MAX = 255; // highest possible base stat

async function getData(id) {
  return (await getPokemon(id)) ?? notFound();
}

// Prerender every species; forms and names (/pokemon/pikachu) render on demand.
export async function generateStaticParams() {
  const all = await getAllPokemon();
  return all.map(({ id }) => ({ id: String(id) }));
}

function Chevron({ flip }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`size-4 shrink-0 ${flip ? "rotate-180" : ""}`}
    >
      <path
        d="M12.5 15 7.5 10l5-5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Neighbour({ pokemon, next }) {
  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      rel={next ? "next" : "prev"}
      aria-keyshortcuts={next ? "ArrowRight" : "ArrowLeft"}
      className={`inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white transition-colors hover:bg-white/20 coarse:min-h-11`}
    >
      {!next && <Chevron />}
      <span className="tabular-nums">{dexNumber(pokemon.id)}</span>
      <span className="font-semibold">{displayName(pokemon.slug)}</span>
      {next && <Chevron flip />}
    </Link>
  );
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const data = await getData(id);
  const { flavor } = await getSpeciesInfo(data);
  return { title: displayName(data.species.name), description: flavor };
}

export default async function Page({ params }) {
  const { id } = await params;
  const data = await getData(id);
  const name = displayName(data.species.name);
  const tone = typeStyle(data.types[0].type.name);
  const [all, { genus, rarity, gen, flavor, stages }] = await Promise.all([
    getAllPokemon(),
    getSpeciesInfo(data),
  ]);
  const card = {
    ...cardData(data, { genus, rarity }),
    missingIn: await getMissingIn(data.id),
  };
  const [matchups, whereToFind, moves] = await Promise.all([
    getMatchups(card),
    getWhereToFind(data.id),
    getMoves(data),
  ]);
  // The stage before this one, for "Evolve it from …" when it isn't found in the wild.
  const stage = stages.findIndex((s) => s.some((m) => m.id === data.id));
  const before = stages[stage - 1]?.[0];
  const evolveFrom = before && {
    id: before.id,
    name: displayName(before.slug),
    how: stages[stage].find((m) => m.id === data.id).how,
  };
  // The album page this sticker lives on, so the back link returns to it (and the morph finds its slot).
  const albumPage = Math.ceil(data.id / PAGE_SIZE);
  // Evolution members as mini cards (types come from each Pokémon's own data).
  const evolution = await Promise.all(
    stages.map((stage) =>
      Promise.all(
        stage.map(async (m) => ({
          ...m,
          card: {
            ...cardData(await getPokemon(m.id)),
            missingIn: await getMissingIn(m.id),
          },
        })),
      ),
    ),
  );
  const prev = all[data.id - 2];
  const next = all[data.id];

  return (
    <article>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <BackLink href={albumPage > 1 ? `/?page=${albumPage}` : "/"} />
        <GamePicker />
      </div>
      <div className="album-page mt-6 overflow-hidden rounded-[26px] bg-page shadow-[0_24px_40px_-24px_rgb(0_0_0/0.55)]">
        <header className="bg-sun px-6 py-4 sm:px-10 sm:py-5">
          <h1 className="flex flex-wrap items-baseline justify-between gap-x-4 font-display text-4xl sm:text-6xl">
            {name}{" "}
            <span className="text-2xl tabular-nums sm:text-4xl">
              {dexNumber(data.id)}
            </span>
          </h1>
        </header>

        <div className="grid md:grid-cols-2">
          <div className="flex items-center justify-center p-8 sm:p-12 md:border-r-2 md:border-dashed md:border-board/20">
            {/* The sticker carries species, types and total, so the column beside it doesn't repeat them. */}
            <div className="slot relative w-full max-w-xs p-2">
              <span
                aria-hidden="true"
                className="absolute right-4 top-2.5 font-display text-base tabular-nums text-board/45"
              >
                {dexNumber(data.id)}
              </span>
              <TradingCard pokemon={card} size="lg" preload />
              <p
                aria-hidden="true"
                className="pt-2 text-center font-display text-base tabular-nums text-board/80"
              >
                {dexNumber(data.id)}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <GameNotice missingIn={card.missingIn} gen={gen} />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              {data.cries?.latest && <CryButton src={data.cries.latest} />}
              <TeamButton id={data.id} missingIn={card.missingIn} />
            </div>

            {flavor && (
              <p className="mt-5 max-w-prose text-lg leading-relaxed">
                {flavor}
              </p>
            )}

            <Matchups byGen={matchups} />
            <WhereToFind
              byGame={whereToFind}
              evolveFrom={evolveFrom}
              missingIn={card.missingIn}
            />

            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-2 border-y-2 border-dashed border-board/20 py-4">
              <div className="flex items-baseline gap-2">
                <dt className="text-sm text-board-deep/80">Height</dt>
                <dd className="font-display text-2xl tabular-nums">
                  {data.height / 10} m
                </dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-sm text-board-deep/80">Weight</dt>
                <dd className="font-display text-2xl tabular-nums">
                  {data.weight / 10} kg
                </dd>
              </div>
            </dl>

            <h2 className="mt-8 font-display text-2xl">Base stats</h2>
            <dl className="mt-3 space-y-2.5">
              {data.stats.map(({ stat, base_stat }) => (
                <div
                  key={stat.name}
                  className="grid grid-cols-[4.5rem_2.25rem_1fr] items-center gap-3"
                >
                  <dt className="text-sm text-board-deep/80">
                    {STAT_LABELS[stat.name] ?? stat.name}
                  </dt>
                  <dd className="text-right text-sm font-semibold tabular-nums">
                    {base_stat}
                  </dd>
                  {/* A printed bar: dot-screened ink inside a dashed outline. */}
                  <dd
                    aria-hidden="true"
                    className="h-4 rounded-full border-2 border-dashed border-board/20 p-0.5"
                  >
                    <div
                      className={`relative h-full overflow-hidden rounded-full ${tone.solid}`}
                      style={{ width: `${(base_stat / STAT_MAX) * 100}%` }}
                    >
                      <span className="ben-day absolute inset-0" />
                    </div>
                  </dd>
                </div>
              ))}
              <div className="grid grid-cols-[4.5rem_2.25rem_1fr] items-center gap-3 border-t-2 border-dashed border-board/20 pt-2.5">
                <dt className="text-sm font-semibold">Total</dt>
                <dd className="text-right text-sm font-semibold tabular-nums">
                  {card.total}
                </dd>
              </div>
            </dl>
          </div>

          <Moves
            moves={moves.moves}
            byGame={moves.byGame}
            missingIn={card.missingIn}
          />
          <Evolution stages={evolution} currentId={data.id} />
        </div>
      </div>

      <nav
        aria-label="Previous and next Pokémon"
        className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4"
      >
        {/* Three columns, so the hint sits on the page's centre whatever the names' widths. */}
        <div>{prev && <Neighbour pokemon={prev} />}</div>
        <KeyHint action="to browse" className="hidden md:flex" />
        <div className="col-start-3 text-right">
          {next && <Neighbour pokemon={next} next />}
        </div>
      </nav>
      <KeyboardNav
        prev={prev && `/pokemon/${prev.id}`}
        next={next && `/pokemon/${next.id}`}
      />
    </article>
  );
}
