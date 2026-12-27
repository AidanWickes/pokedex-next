"use client";

import BackLink from "@/components/BackLink";

export default function Error({ retry }) {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Couldn’t reach the Pokédex</h1>
      <p className="mt-3 text-orange-950/80">
        The Pokémon data service didn’t respond. Try again in a moment.
      </p>
      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-stone-700"
        >
          Try again
        </button>
        <BackLink />
      </div>
    </div>
  );
}
