"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import TypeBadge from "@/components/TypeBadge";
import { TYPE_NAMES, artwork, dexNumber, filterPokemon, typeStyle } from "@/lib/pokemon";

// The page is static, so the URL (?q=&type=) is only known in the browser.
// Prerender the unfiltered grid, then swap in the URL-aware one.
export default function PokemonGrid({ pokemon }) {
  return (
    <Suspense fallback={<Browser pokemon={pokemon} />}>
      <BrowserFromUrl pokemon={pokemon} />
    </Suspense>
  );
}

function BrowserFromUrl({ pokemon }) {
  const params = useSearchParams();
  return <Browser pokemon={pokemon} initialQuery={params.get("q") ?? ""} initialType={params.get("type") ?? ""} />;
}

function Browser({ pokemon, initialQuery = "", initialType = "" }) {
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState(initialType);
  const types = TYPE_NAMES.filter((t) => pokemon.some((p) => p.types.includes(t)));
  const matches = filterPokemon(pokemon, query, type);
  const filtered = query.trim() || type;

  function update(nextQuery, nextType) {
    setQuery(nextQuery);
    setType(nextType);
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextType) params.set("type", nextType);
    const search = params.toString();
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
  }

  return (
    <>
      <div className="relative mx-auto mb-5 max-w-md">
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
          onChange={(e) => update(e.target.value, type)}
          placeholder="Search by name or number"
          autoComplete="off"
          className="w-full rounded-xl border-0 bg-white py-3 pl-12 pr-4 text-base shadow-sm shadow-rose-900/10 placeholder:text-stone-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        />
      </div>

      <div role="group" aria-label="Filter by type" className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        <Chip active={!type} onClick={() => update(query, "")}>
          All types
        </Chip>
        {types.map((t) => (
          <Chip key={t} active={type === t} type={t} onClick={() => update(query, type === t ? "" : t)}>
            {t}
          </Chip>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered ? `${matches.length} Pokémon found` : ""}
      </p>

      {matches.length === 0 ? (
        <p className="py-16 text-center text-orange-950/80">
          No Pokémon match your search.{" "}
          <button type="button" onClick={() => update("", "")} className="font-semibold text-stone-900 underline underline-offset-4">
            Clear filters
          </button>
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {matches.map((p, index) => (
            <li key={p.id}>
              <Link
                href={`/pokemon/${p.id}`}
                className="flex h-full flex-col rounded-xl bg-white p-2 pb-3 shadow-sm shadow-rose-900/10 transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-rose-900/15 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className={`relative block rounded-lg ${typeStyle(p.types[0]).soft}`}>
                  <span className="absolute left-2.5 top-2 text-xs font-medium tabular-nums text-stone-600">
                    {dexNumber(p.id)}
                  </span>
                  <Image
                    src={artwork(p.id)}
                    alt=""
                    width={475}
                    height={475}
                    sizes="(min-width: 1152px) 260px, (min-width: 1024px) 23vw, (min-width: 640px) 30vw, 45vw"
                    preload={!filtered && index < 8}
                    className="aspect-square w-full p-3"
                  />
                </span>
                <span className="mt-2.5 text-center text-base font-semibold sm:text-lg">{p.name}</span>
                <span className="mt-1.5 flex justify-center gap-1.5">
                  {p.types.map((t) => (
                    <TypeBadge key={t} type={t} />
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Chip({ active, type, onClick, children }) {
  const tone = type && typeStyle(type);
  const look = active
    ? type
      ? `${tone.soft} ${tone.text} ring-2 ring-inset ring-current`
      : "bg-stone-900 text-white"
    : "bg-white/60 text-stone-800 hover:bg-white";
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors ${type ? "capitalize" : ""} ${look}`}
    >
      {type && <span aria-hidden="true" className={`size-2 rounded-full ${tone.bar}`} />}
      {children}
    </button>
  );
}
