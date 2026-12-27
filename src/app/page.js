import PokemonGrid from "@/components/PokemonGrid";
import { cardData, getAllPokemon, getCardSpecies, getPokemon } from "@/lib/pokemon";

export default async function Home() {
  const all = await getAllPokemon();
  const pokemon = await Promise.all(
    all.map(async ({ id }) => {
      const data = await getPokemon(id);
      return cardData(data, await getCardSpecies(data));
    }),
  );

  return (
    <>
      <header className="mb-8 text-center">
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">Pokédex</h1>
        <p className="mt-3 text-orange-950/80">All 151 original Pokémon</p>
      </header>
      <PokemonGrid pokemon={pokemon} />
    </>
  );
}
