import Image from "next/image";
import Link from "next/link";
import { artwork, dexNumber, displayName } from "@/lib/pokemon";

async function getData() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151", {
    cache: "force-cache",
  });
  if (!res.ok) throw new Error("Failed to fetch data");

  const { results } = await res.json();
  return results.map((pokemon, index) => ({ id: index + 1, name: pokemon.name }));
}

export default async function Home() {
  const data = await getData();

  return (
    <>
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Pokédex</h1>
        <p className="mt-3 text-orange-950/80">All 151 original Pokémon</p>
      </header>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {data.map((pokemon, index) => (
          <li key={pokemon.id}>
            <Link
              href={`/pokemon/${pokemon.id}`}
              className="flex flex-col items-center rounded-xl bg-white p-3 pb-4 shadow-sm shadow-rose-900/10 transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-rose-900/15 sm:p-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <Image
                src={artwork(pokemon.id)}
                alt=""
                width={475}
                height={475}
                sizes="(min-width: 1152px) 260px, (min-width: 1024px) 23vw, (min-width: 640px) 30vw, 45vw"
                preload={index < 8}
                className="aspect-square w-full"
              />
              <span className="mt-2 text-base font-semibold sm:text-lg">
                {displayName(pokemon.name)}
              </span>
              <span className="text-sm tabular-nums text-stone-500">
                {dexNumber(pokemon.id)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
