import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BackLink from "@/components/BackLink";
import CryButton from "@/components/CryButton";
import Evolution from "@/components/Evolution";
import TypeBadge from "@/components/TypeBadge";
import { artwork, dexNumber, displayName, getAllPokemon, getPokemon, getSpeciesInfo, typeStyle } from "@/lib/pokemon";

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

// Prerender the original 151; any other ID or name still renders on demand.
export async function generateStaticParams() {
  const all = await getAllPokemon();
  return all.map(({ id }) => ({ id: String(id) }));
}

function Chevron({ flip }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className={`size-4 shrink-0 ${flip ? "rotate-180" : ""}`}>
      <path d="M12.5 15 7.5 10l5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Neighbour({ pokemon, next }) {
  return (
    <Link
      href={`/pokemon/${pokemon.id}`}
      rel={next ? "next" : "prev"}
      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-orange-950/80 transition-colors hover:bg-white/40 hover:text-stone-900 ${next ? "ml-auto" : ""}`}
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
  return { title: displayName(data.name), description: flavor };
}

export default async function Page({ params }) {
  const { id } = await params;
  const data = await getData(id);
  const name = displayName(data.name);
  const tone = typeStyle(data.types[0].type.name);
  const total = data.stats.reduce((sum, s) => sum + s.base_stat, 0);
  const [all, { genus, flavor, stages }] = await Promise.all([getAllPokemon(), getSpeciesInfo(data)]);
  const prev = all[data.id - 2];
  const next = all[data.id];

  return (
    <article>
      <BackLink />
      <div className="mt-6 grid overflow-hidden rounded-2xl bg-white shadow-xl shadow-rose-900/15 md:grid-cols-2">
        <div className={`flex items-center justify-center p-8 sm:p-12 ${tone.soft}`}>
          <Image
            src={artwork(data.id)}
            alt={`Official artwork of ${name}`}
            width={475}
            height={475}
            sizes="(min-width: 768px) 400px, 80vw"
            preload
            className="aspect-square w-full max-w-sm"
          />
        </div>

        <div className="p-6 sm:p-10">
          <h1 className="text-4xl font-bold tracking-tight">
            {name}{" "}
            <span className="font-medium tabular-nums text-stone-500">
              {dexNumber(data.id)}
            </span>
          </h1>
          {genus && <p className="mt-1 text-stone-600">{genus}</p>}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <ul className="flex gap-2" aria-label="Types">
              {data.types.map(({ type }) => (
                <li key={type.name}>
                  <TypeBadge type={type.name} size="md" />
                </li>
              ))}
            </ul>
            {data.cries?.latest && (
              <span className="ml-auto">
                <CryButton src={data.cries.latest} />
              </span>
            )}
          </div>

          {flavor && <p className="mt-6 max-w-prose leading-relaxed text-stone-700">{flavor}</p>}

          <dl className="mt-8 grid grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-stone-500">Height</dt>
              <dd className="text-2xl font-semibold tabular-nums">{data.height / 10} m</dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Weight</dt>
              <dd className="text-2xl font-semibold tabular-nums">{data.weight / 10} kg</dd>
            </div>
          </dl>

          <h2 className="mt-10 text-lg font-semibold">Base stats</h2>
          <dl className="mt-3 space-y-2.5">
            {data.stats.map(({ stat, base_stat }) => (
              <div key={stat.name} className="grid grid-cols-[4.5rem_2.25rem_1fr] items-center gap-3">
                <dt className="text-sm text-stone-600">{STAT_LABELS[stat.name] ?? stat.name}</dt>
                <dd className="text-right text-sm font-semibold tabular-nums">{base_stat}</dd>
                <dd aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-stone-100">
                  <div className={`h-full rounded-full ${tone.bar}`} style={{ width: `${(base_stat / STAT_MAX) * 100}%` }} />
                </dd>
              </div>
            ))}
            <div className="grid grid-cols-[4.5rem_2.25rem_1fr] items-center gap-3 border-t border-stone-200 pt-2.5">
              <dt className="text-sm font-semibold">Total</dt>
              <dd className="text-right text-sm font-semibold tabular-nums">{total}</dd>
            </div>
          </dl>
        </div>

        <Evolution stages={stages} currentId={data.id} />
      </div>

      <nav aria-label="Previous and next Pokémon" className="mt-6 flex items-center gap-4">
        {prev && <Neighbour pokemon={prev} />}
        {next && <Neighbour pokemon={next} next />}
      </nav>
    </article>
  );
}
