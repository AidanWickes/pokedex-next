"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_GAME, gameById } from "@/lib/games";

// The game the player picked, remembered in this browser. Pages are prerendered with the
// default game; React swaps in the saved one right after hydration.
const KEY = "pokedex-game";
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function read() {
  try {
    return localStorage.getItem(KEY) ?? DEFAULT_GAME.id;
  } catch {
    return DEFAULT_GAME.id; // storage blocked: fall back to the default
  }
}

export function useGame() {
  return gameById(useSyncExternalStore(subscribe, read, () => DEFAULT_GAME.id));
}

export function setGame(id) {
  try {
    localStorage.setItem(KEY, id);
  } catch {}
  listeners.forEach((listener) => listener());
}
