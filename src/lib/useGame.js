"use client";

import { useMemo, useSyncExternalStore } from "react";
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

// The player's team, up to TEAM_SIZE Pokémon ids, kept per game: { [gameId]: [ids] }.
// Picked moves live apart, so teams saved before moves keep working:
// { [gameId]: { [id]: [move slugs] } }.
const TEAM_KEY = "pokedex-team";
const MOVES_KEY = "pokedex-team-moves";
export { TEAM_SIZE } from "@/lib/games";

function readRaw(key) {
  try {
    return localStorage.getItem(key) ?? "{}";
  } catch {
    return "{}";
  }
}
const readTeams = () => readRaw(TEAM_KEY);
const readMoves = () => readRaw(MOVES_KEY);

function parseTeams(raw) {
  try {
    return JSON.parse(raw) ?? {};
  } catch {
    return {}; // edited by hand or corrupted: start again
  }
}

export function useTeam(gameId) {
  const raw = useSyncExternalStore(subscribe, readTeams, () => "{}");
  return useMemo(() => parseTeams(raw)[gameId] ?? [], [raw, gameId]);
}

export function useTeamMoves(gameId) {
  const raw = useSyncExternalStore(subscribe, readMoves, () => "{}");
  return useMemo(() => parseTeams(raw)[gameId] ?? {}, [raw, gameId]);
}

// Saves a game's team and, if given, its moves; members no longer on the team lose theirs.
export function setTeam(gameId, ids, moves) {
  const all = parseTeams(readMoves());
  const kept = Object.fromEntries(
    ids
      .map((id) => [id, (moves ?? all[gameId] ?? {})[id]])
      .filter(([, m]) => m?.length),
  );
  try {
    localStorage.setItem(
      TEAM_KEY,
      JSON.stringify({ ...parseTeams(readTeams()), [gameId]: ids }),
    );
    localStorage.setItem(MOVES_KEY, JSON.stringify({ ...all, [gameId]: kept }));
  } catch {}
  listeners.forEach((listener) => listener());
}
