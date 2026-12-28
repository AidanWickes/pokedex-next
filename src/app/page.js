import GamePicker from "@/components/GamePicker";
import PokemonGrid from "@/components/PokemonGrid";
import Link from "next/link";
import { getAlbum } from "@/lib/pokemon";

export default async function Home() {
  const pokemon = await getAlbum();

  return (
    <>
      <header className="mb-10 text-center">
        <h1 className="title-print font-display text-6xl sm:text-8xl">
          Pokédex
        </h1>
        <p className="mt-3 font-display text-xl text-white sm:text-2xl">
          All {pokemon.length} Pokémon
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <GamePicker />
          {[
            ["/team", "Your team"],
            ["/types", "Type chart"],
            ["/gyms", "Gym guide"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="-my-3 rounded py-3 text-sm font-semibold text-white/85 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              {label}
            </Link>
          ))}
        </div>
      </header>
      <PokemonGrid pokemon={pokemon} />
    </>
  );
}
