"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// ← and → step through the Pokédex, unless the user is typing.
export default function KeyboardNav({ prev, next }) {
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(e) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.target.closest?.("input, textarea, select, [contenteditable]")) return;
      const href = e.key === "ArrowLeft" ? prev : e.key === "ArrowRight" ? next : null;
      if (href) router.push(href);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router, prev, next]);

  return null;
}
