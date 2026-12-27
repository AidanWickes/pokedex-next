"use client";

import { useEffect, useState } from "react";

const KEYS = [
  {
    key: "ArrowLeft",
    label: "Left arrow",
    path: "M15 10H5m4.5-4.5L5 10l4.5 4.5",
  },
  {
    key: "ArrowRight",
    label: "Right arrow",
    path: "M5 10h10m-4.5-4.5L15 10l-4.5 4.5",
  },
];

// "← → to …" under the album and on detail pages, for visitors with a keyboard. The key caps
// press in when the keys are used, so the hint confirms the shortcut as it is learned.
export default function KeyHint({ action, className = "" }) {
  const [pressed, setPressed] = useState(null);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]"))
        return;
      if (KEYS.some((k) => k.key === e.key)) setPressed(e.key);
    }
    const release = () => setPressed(null);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", release);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", release);
      window.removeEventListener("blur", release);
    };
  }, []);

  return (
    <p
      className={`items-center gap-2 text-sm text-white/80 coarse:hidden ${className}`}
    >
      <span className="flex gap-1">
        {KEYS.map(({ key, label, path }) => (
          <kbd
            key={key}
            className={`flex size-7 items-center justify-center rounded-md border border-white/40 text-white transition-[background-color,transform,border-bottom-width] duration-150 ${
              pressed === key
                ? "border-b bg-white/30 motion-safe:translate-y-px"
                : "border-b-[3px] bg-white/10"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-3.5"
            >
              <path d={path} />
            </svg>
            <span className="sr-only">{label} </span>
          </kbd>
        ))}
      </span>{" "}
      {action}
    </p>
  );
}
