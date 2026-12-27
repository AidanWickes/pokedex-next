import GamePicker from "@/components/GamePicker";
import PokemonGrid from "@/components/PokemonGrid";
import {
  cardData,
  getAllPokemon,
  getCardSpecies,
  getMissingIn,
  getPokemon,
} from "@/lib/pokemon";

export default async function Home() {
  const all = await getAllPokemon();
  const pokemon = await Promise.all(
    all.map(async ({ id }) => {
      const data = await getPokemon(id);
      return {
        ...cardData(data, await getCardSpecies(data)),
        missingIn: await getMissingIn(id),
      };
    }),
  );

  return (
    <>
      <header className="mb-10 text-center">
        <h1 className="title-print font-display text-6xl sm:text-8xl">
          Pokédex
        </h1>
        <p className="mt-3 font-display text-xl text-white sm:text-2xl">
          All {pokemon.length} original Pokémon
        </p>
        <GamePicker className="mt-6 justify-center" />
      </header>
      <PokemonGrid pokemon={pokemon} />
    </>
  );
}
