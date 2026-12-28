import GamePicker from "@/components/GamePicker";
import PokemonGrid from "@/components/PokemonGrid";
import SiteNav from "@/components/SiteNav";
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
          <SiteNav />
        </div>
      </header>
      <PokemonGrid pokemon={pokemon} />
    </>
  );
}
