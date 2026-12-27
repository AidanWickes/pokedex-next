"use client";

import BackLink from "@/components/BackLink";

export default function Error({ retry }) {
  return (
    <div className="mx-auto max-w-md py-10 text-center">
      <div className="album-page rounded-[26px] bg-page px-6 py-10 shadow-[0_24px_40px_-24px_rgb(0_0_0/0.55)]">
        <div aria-hidden="true" className="slot mx-auto flex aspect-[3/4] w-28 items-center justify-center font-display text-5xl text-board/60">
          ?
        </div>
        <h1 className="mt-6 font-display text-4xl">Couldn’t reach the Pokédex</h1>
        <p className="mt-3 text-board-deep/80">
          The Pokémon data service didn’t respond. Try again in a moment.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-8 rounded-full bg-sun px-6 py-2.5 text-sm font-semibold text-board-deep transition-colors hover:bg-[#ffd447] coarse:min-h-11"
        >
          Try again
        </button>
      </div>
      <div className="mt-8">
        <BackLink />
      </div>
    </div>
  );
}
