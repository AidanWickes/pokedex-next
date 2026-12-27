import PokemonGrid from "@/components/PokemonGrid";
import { displayName, getAllPokemon, getPokemon } from "@/lib/pokemon";

export default async function Home() {
  const all = await getAllPokemon();
  const pokemon = await Promise.all(
    all.map(async ({ id }) => {
      const data = await getPokemon(id);
      return { id, name: displayName(data.name), types: data.types.map((t) => t.type.name) };
    }),
  );

  return (
    <>
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Pokédex</h1>
        <p className="mt-3 text-orange-950/80">All 151 original Pokémon</p>
      </header>
      <PokemonGrid pokemon={pokemon} />
    </>
  );
}
