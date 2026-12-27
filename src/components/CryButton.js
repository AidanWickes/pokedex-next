"use client";

import { useSyncExternalStore } from "react";

// Cries are Ogg Vorbis; hide the button where the browser can't play them.
const subscribe = () => () => {};
const canPlayOgg = () =>
  document.createElement("audio").canPlayType('audio/ogg; codecs="vorbis"') !== "";

export default function CryButton({ src }) {
  const supported = useSyncExternalStore(subscribe, canPlayOgg, () => false);
  if (!supported) return null;

  function play() {
    const audio = new Audio(src);
    audio.volume = 0.5;
    audio.play().catch(() => {});
  }

  return (
    <button
      type="button"
      onClick={play}
      className="inline-flex items-center gap-1.5 rounded-full bg-sun px-3.5 py-1.5 text-sm font-semibold text-board-deep transition-colors hover:bg-[#ffd447] coarse:min-h-11"
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-4">
        <path d="M3 8v4h3l4 3V5L6 8H3Z" fill="currentColor" stroke="none" />
        <path d="M13.5 7.5a3.5 3.5 0 0 1 0 5M15.5 5.5a6.5 6.5 0 0 1 0 9" strokeLinecap="round" />
      </svg>
      Play cry
    </button>
  );
}
