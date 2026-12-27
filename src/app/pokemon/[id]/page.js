import Link from "next/link";
import { notFound } from "next/navigation";

async function getData(id) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
    cache: "force-cache",
  });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error("Failed to fetch data");

  const pokemon = await res.json();
  pokemon.image = `https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${pokemon.id.toString().padStart(3, "0")}.png`;
  return pokemon;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const data = await getData(id);
  return { title: data.name.charAt(0).toUpperCase() + data.name.slice(1) };
}

export default async function Page({ params }) {
  const { id } = await params;
  const data = await getData(id);
  return (
    <>
      <h1 className="mb-8 text-center text-4xl font-bold capitalize">
        {data.name}
      </h1>
      <div className="flex flex-col items-center rounded-md bg-purple-50 p-8">
        <img src={data.image} alt={data.name} />
        <p className="text-lg font-bold">ID: {data.id}</p>
        <p>
          <span className="mr-2 font-bold">Weight:</span>
          {data.weight / 10} kg
        </p>
        <p>
          <span className="mr-2 font-bold">Height:</span>
          {data.height / 10} m
        </p>
        <h2 className="mb-2 mt-6 text-2xl">Types</h2>
        {data.types.map(({ type }) => (
          <p className="capitalize" key={type.name}>
            {type.name}
          </p>
        ))}
      </div>
      <p className="mt-10 text-center">
        <Link href="/">
          <span className="rounded-md bg-blue-500 px-5 py-2.5 text-sm text-white hover:bg-blue-600 hover:shadow-lg focus:outline-none">
            Home
          </span>
        </Link>
      </p>
    </>
  );
}
