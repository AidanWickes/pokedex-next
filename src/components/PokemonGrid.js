"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { artwork, dexNumber, searchPokemon } from "@/lib/pokemon";

export default function PokemonGrid({ pokemon }) {
  const [query, setQuery] = useState("");
  const q = query.trim();
  const matches = searchPokemon(pokemon, q);

  return (
    <>
      <div className="relative mx-auto mb-8 max-w-md">
        <label htmlFor="search" className="sr-only">
          Search by name or number
        </label>
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-stone-500">
          <circle cx="9" cy="9" r="5.5" />
          <path d="m13 13 4 4" strokeLinecap="round" />
        </svg>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or number"
          autoComplete="off"
          className="w-full rounded-xl border-0 bg-white py-3 pl-12 pr-4 text-base shadow-sm shadow-rose-900/10 placeholder:text-stone-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        />
      </div>

      <p className="sr-only" aria-live="polite">
        {q ? `${matches.length} Pokémon found` : ""}
      </p>

      {matches.length === 0 ? (
        <p className="py-16 text-center text-orange-950/80">
          No Pokémon match “{q}”.{" "}
          <button type="button" onClick={() => setQuery("")} className="font-semibold text-stone-900 underline underline-offset-4">
            Clear search
          </button>
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {matches.map((p, index) => (
            <li key={p.id}>
              <Link
                href={`/pokemon/${p.id}`}
                className="flex flex-col items-center rounded-xl bg-white p-3 pb-4 shadow-sm shadow-rose-900/10 transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-rose-900/15 sm:p-4 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <Image
                  src={artwork(p.id)}
                  alt=""
                  width={475}
                  height={475}
                  sizes="(min-width: 1152px) 260px, (min-width: 1024px) 23vw, (min-width: 640px) 30vw, 45vw"
                  preload={!q && index < 8}
                  className="aspect-square w-full"
                />
                <span className="mt-2 text-base font-semibold sm:text-lg">{p.name}</span>
                <span className="text-sm tabular-nums text-stone-500">{dexNumber(p.id)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
