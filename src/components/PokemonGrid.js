"use client";

import {
  Suspense,
  ViewTransition,
  addTransitionType,
  startTransition,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { useSearchParams } from "next/navigation";
import KeyHint from "@/components/KeyHint";
import { typesFor } from "@/lib/games";
import { useGame } from "@/lib/useGame";
import TradingCard, { preloadArt } from "@/components/TradingCard";
import {
  PAGE_SIZE,
  TYPE_NAMES,
  dexNumber,
  filterPokemon,
  typeStyle,
} from "@/lib/pokemon";

// The page is static, so the URL (?q=&type=&page=) is only known in the browser.
// Prerender page 1 of the unfiltered album, then swap in the URL-aware one.
export default function PokemonGrid({ pokemon }) {
  return (
    <Suspense fallback={<Browser pokemon={pokemon} />}>
      <BrowserFromUrl pokemon={pokemon} />
    </Suspense>
  );
}

function BrowserFromUrl({ pokemon }) {
  const params = useSearchParams();
  return (
    <Browser
      pokemon={pokemon}
      initialQuery={params.get("q") ?? ""}
      initialType={params.get("type") ?? ""}
      initialPage={Number(params.get("page")) || 1}
      initialAll={params.get("all") === "1"}
    />
  );
}

function Browser({
  pokemon: everyPokemon,
  initialQuery = "",
  initialType = "",
  initialPage = 1,
  initialAll = false,
}) {
  // Search, the type tabs and the stickers all use types as they are in the player's game.
  const game = useGame();
  const gen = game.gen;
  const pokemon = everyPokemon.map((p) => ({ ...p, types: typesFor(p, gen) }));
  const [query, setQuery] = useState(initialQuery);
  const [type, setType] = useState(initialType);
  const [page, setPage] = useState(initialPage);
  // By default the album holds only Pokémon you can get in the chosen game; `all` shows the rest, faded.
  const [all, setAll] = useState(initialAll);
  const albumRef = useRef(null);
  const searchRef = useRef(null);
  const swipeRef = useRef(null);
  const glideUp = useRef(false);
  const inGame = pokemon.filter((p) => !p.missingIn?.includes(game.id));
  // Only the types of Pokémon in the chosen game (Red & Blue has no Steel, Dark or Fairy tab),
  // plus a type the link asked for, so its tab can still be switched off.
  const types = TYPE_NAMES.filter(
    (t) => t === type || inGame.some((p) => p.types.includes(t)),
  );
  const matches = filterPokemon(all ? pokemon : inGame, query, type);
  const hidden = all
    ? 0
    : filterPokemon(pokemon, query, type).length - matches.length;
  const filtered = query.trim() || type;
  const pageCount = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const current = Math.min(Math.max(page, 1), pageCount);
  const items = matches.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const title = filtered
    ? type
      ? `${type} type`
      : "Search results"
    : `Page ${current}`;
  const detail = filtered
    ? `${matches.length} Pokémon`
    : items.length
      ? `${dexNumber(items[0].id)} – ${dexNumber(items.at(-1).id)}`
      : "";

  // Whichever way the visitor turns next, that page's artwork is already on its way.
  for (const p of [
    ...matches.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE),
    ...matches.slice((current - 2) * PAGE_SIZE, (current - 1) * PAGE_SIZE),
  ]) {
    preloadArt(p.id);
  }

  function syncUrl(nextQuery, nextType, nextPage, nextAll = all) {
    const params = new URLSearchParams();
    if (nextAll) params.set("all", "1");
    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    if (nextType) params.set("type", nextType);
    if (nextPage > 1) params.set("page", nextPage);
    const game = new URLSearchParams(window.location.search).get("game");
    if (game) params.set("game", game); // kept for GamePicker's shareable links
    const search = params.toString();
    window.history.replaceState(
      null,
      "",
      search ? `?${search}` : window.location.pathname,
    );
  }

  // A new search or type opens the album at its first page.
  function update(nextQuery, nextType) {
    setQuery(nextQuery);
    setType(nextType);
    setPage(1);
    syncUrl(nextQuery, nextType, 1);
  }

  function showAll(next) {
    setAll(next);
    setPage(1);
    syncUrl(query, type, 1, next);
  }

  // Turning a page is a transition tagged with its direction, which picks the flip in globals.css.
  function turn(to) {
    if (to < 1 || to > pageCount || to === current) return;
    // Turned from further down the page: flip in place, then glide up to the new page's top.
    glideUp.current = (albumRef.current?.getBoundingClientRect().top ?? 0) < 0;
    if (glideUp.current && !document.startViewTransition)
      requestAnimationFrame(toPageTop);
    startTransition(() => {
      addTransitionType(to > current ? "page-forward" : "page-back");
      setPage(to);
    });
    syncUrl(query, type, to);
  }

  function toPageTop() {
    glideUp.current = false;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    albumRef.current?.scrollIntoView({
      block: "start",
      behavior: reduce ? "auto" : "smooth",
    });
  }

  // Scrolling mid-flip would drag the page out from under the turning leaf, so wait for it to land.
  function afterFlip(instance) {
    if (!glideUp.current) return;
    Promise.all(
      (instance.group?.getAnimations?.() ?? []).map((a) => a.finished),
    ).then(toPageTop, toPageTop);
  }

  // ← → turn pages and / jumps to the search, unless the visitor is typing.
  const onKeyDown = useEffectEvent((e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey)
      return;
    if (e.target.closest?.("input, textarea, select, [contenteditable]"))
      return;
    if (e.key === "ArrowLeft") turn(current - 1);
    else if (e.key === "ArrowRight") turn(current + 1);
    else if (e.key === "/") {
      e.preventDefault();
      searchRef.current?.focus();
    }
  });
  useEffect(() => {
    const listener = (e) => onKeyDown(e);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  // On touch, a sideways swipe across the page turns it; vertical scrolling is left alone.
  function onPointerDown(e) {
    swipeRef.current =
      e.pointerType === "touch" ? { x: e.clientX, y: e.clientY } : null;
  }
  function onPointerUp(e) {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - start.y) * 1.5)
      turn(dx < 0 ? current + 1 : current - 1);
  }

  return (
    <>
      <div className="relative mx-auto mb-4 max-w-md">
        <label htmlFor="search" className="sr-only">
          Search by name or number
        </label>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-board"
        >
          <circle cx="9" cy="9" r="5.5" />
          <path d="m13 13 4 4" strokeLinecap="round" />
        </svg>
        <input
          ref={searchRef}
          id="search"
          type="search"
          value={query}
          onChange={(e) => update(e.target.value, type)}
          placeholder="Search by name or number"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          className="search-field h-12 w-full rounded-full border-0 bg-white pl-12 pr-14 text-base text-board-deep caret-board shadow-[0_10px_24px_-12px_rgb(0_0_0/0.5)] transition-shadow placeholder:text-board-deep/70 focus:shadow-[0_14px_28px_-12px_rgb(0_0_0/0.6)]"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              update("", type);
              searchRef.current?.focus();
            }}
            className="absolute right-1 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-board transition-colors hover:bg-board/10 coarse:size-11"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              className="size-4"
            >
              <path d="m5.5 5.5 9 9m0-9-9 9" />
            </svg>
          </button>
        ) : (
          <kbd
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rounded-md border border-board/25 px-2 py-0.5 font-sans text-xs font-semibold text-board-deep/70 coarse:hidden"
          >
            /
          </kbd>
        )}
      </div>

      <label className="mx-auto mb-7 flex w-fit cursor-pointer items-center gap-3 py-1 text-sm font-semibold text-white/85 hover:text-white coarse:min-h-11">
        <input
          type="checkbox"
          role="switch"
          checked={!all}
          onChange={(e) => showAll(!e.target.checked)}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="relative h-6 w-10 shrink-0 rounded-full bg-white/25 transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow-[0_1px_3px_rgb(0_0_0/0.35)] after:transition-transform peer-checked:bg-sun peer-checked:after:translate-x-4 peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-sun motion-reduce:transition-none motion-reduce:after:transition-none"
        />
        Only Pokémon in {game.name}
      </label>

      {/* Divider tabs along the top edge of the album, one per type, in that type's colour.
          Inset by the page's corner radius so the end tabs stand on the flat edge. */}
      <TabRow>
        <Tab active={!type} onClick={() => update(query, "")}>
          All types
        </Tab>
        {types.map((t) => (
          <Tab
            key={t}
            active={type === t}
            type={t}
            onClick={() => update(query, type === t ? "" : t)}
          >
            {t}
          </Tab>
        ))}
      </TabRow>

      <p className="sr-only" aria-live="polite">
        {[
          filtered && `${matches.length} Pokémon found.`,
          pageCount > 1 && `Page ${current} of ${pageCount}.`,
        ]
          .filter(Boolean)
          .join(" ")}
      </p>

      {matches.length === 0 ? (
        <section className="album-page rounded-[26px] bg-page px-6 py-14 text-center shadow-[0_24px_40px_-24px_rgb(0_0_0/0.55)]">
          <div
            aria-hidden="true"
            className="slot mx-auto flex aspect-[3/4] w-28 items-center justify-center font-display text-5xl text-board/60"
          >
            ?
          </div>
          <p className="mt-6 text-board-deep/80">
            {hidden
              ? `No Pokémon in ${game.name} match your search.`
              : "No Pokémon match your search."}{" "}
            <button
              type="button"
              onClick={() => (hidden ? showAll(true) : update("", ""))}
              className="font-semibold text-board-deep underline underline-offset-4"
            >
              {hidden ? `Show ${hidden} from other games` : "Clear filters"}
            </button>
          </p>
        </section>
      ) : (
        <div ref={albumRef} className="scroll-mt-6">
          <div className="relative isolate">
            {/* The pages still to come, stacked under this one: two sheets, one, or none on the last page. */}
            {Array.from(
              { length: Math.min(2, pageCount - current) },
              (_, i) => (
                <div
                  key={i}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-[26px] shadow-[0_10px_20px_-14px_rgb(0_0_0/0.6)]"
                  style={{
                    transform: `translateY(${(i + 1) * 7}px) scaleX(${1 - (i + 1) * 0.012})`,
                    backgroundColor: i ? "#d6ddeb" : "#e7ebf4",
                    zIndex: -1 - i,
                  }}
                />
              ),
            )}
            <ViewTransition
              update={{
                "page-forward": "flip-forward",
                "page-back": "flip-back",
                default: "none",
              }}
              onUpdate={afterFlip}
            >
              <section
                aria-labelledby="album-page-title"
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (swipeRef.current = null)}
                className="album-page touch-pan-y overflow-hidden rounded-[26px] bg-page shadow-[0_24px_40px_-24px_rgb(0_0_0/0.55)]"
              >
                <header className="flex flex-wrap items-baseline justify-between gap-x-4 bg-sun px-5 py-3 sm:px-7">
                  <h2
                    id="album-page-title"
                    className="font-display text-2xl capitalize sm:text-3xl"
                  >
                    {title}
                  </h2>
                  <p className="font-display text-lg tabular-nums sm:text-xl">
                    {detail}
                  </p>
                </header>
                <ul className="grid grid-cols-2 gap-x-2 gap-y-4 p-3 sm:grid-cols-3 sm:gap-5 sm:p-6 lg:grid-cols-4">
                  {items.map((p, index) => (
                    <li
                      key={p.id}
                      className="slot relative flex flex-col p-1 sm:p-1.5"
                    >
                      {/* Printed in the slot, under the sticker: shows when its corner peels. */}
                      <span
                        aria-hidden="true"
                        className="absolute right-3 top-2 font-display text-sm tabular-nums text-board/45"
                      >
                        {dexNumber(p.id)}
                      </span>
                      <div className="flex-1">
                        <TradingCard
                          pokemon={p}
                          href={`/pokemon/${p.id}`}
                          preload={current === 1 && index < 8}
                        />
                      </div>
                      <p
                        aria-hidden="true"
                        className="pt-1 text-center font-display text-xs tabular-nums text-board/80 sm:text-sm"
                      >
                        {dexNumber(p.id)}
                      </p>
                    </li>
                  ))}
                </ul>
                {pageCount > 1 && (
                  <nav
                    aria-label="Album pages"
                    className="flex items-center justify-between gap-3 px-3 pb-4 sm:px-6 sm:pb-6"
                  >
                    <PageButton
                      hidden={current === 1}
                      onClick={() => turn(current - 1)}
                    />
                    <p className="font-display text-lg tabular-nums text-cherry">
                      <span aria-hidden="true">– {current} –</span>
                      <span className="sr-only">
                        Page {current} of {pageCount}
                      </span>
                    </p>
                    <PageButton
                      next
                      hidden={current === pageCount}
                      onClick={() => turn(current + 1)}
                    />
                  </nav>
                )}
              </section>
            </ViewTransition>
          </div>
          {pageCount > 1 && (
            <KeyHint
              action="to turn pages"
              className="mt-8 hidden justify-center sm:flex"
            />
          )}
        </div>
      )}
    </>
  );
}

// Turns the album a page back or forward. Kept in place (invisible) at either end so the
// page number stays centred.
function PageButton({ next = false, hidden, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`inline-flex items-center gap-1.5 rounded-full bg-sun py-2 text-sm font-semibold text-board-deep transition-colors hover:bg-[#ffd447] coarse:min-h-11 ${next ? "pl-4 pr-3" : "pl-3 pr-4"} ${hidden ? "invisible" : ""}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`size-4 ${next ? "order-last" : ""}`}
      >
        <path d={next ? "m7.5 5 5 5-5 5" : "M12.5 15 7.5 10l5-5"} />
      </svg>
      <span>
        {next ? "Next" : "Previous"}
        <span className="sr-only sm:not-sr-only"> page</span>
      </span>
    </button>
  );
}

// The scrolling strip of divider tabs; on narrow screens it opens scrolled to the chosen tab.
function TabRow({ children }) {
  const rowRef = useRef(null);
  useEffect(() => {
    const row = rowRef.current;
    const tab = row?.querySelector('[aria-pressed="true"]');
    if (tab && row.scrollWidth > row.clientWidth)
      row.scrollLeft = tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2;
  }, []);
  return (
    <div
      ref={rowRef}
      role="group"
      aria-label="Filter by type"
      className="relative -mx-4 flex items-end gap-0.5 overflow-x-auto px-9 pt-1.5 [mask-image:linear-gradient(to_right,transparent,#000_1rem,#000_calc(100%-2rem),transparent)] [scrollbar-width:none] sm:mx-0 sm:px-5 sm:[mask-image:none] xl:justify-center"
    >
      {children}
    </div>
  );
}

// An album divider tab: tucked in when off, standing taller in its type's ink when on.
// Height changes at the top only, so every label shares one baseline.
function Tab({ active, type, onClick, children }) {
  const tone = type && typeStyle(type);
  const look = active
    ? `${type ? `${tone.solid} text-white` : "bg-sun text-board-deep"} pt-3 coarse:min-h-[3.125rem]`
    : `${type ? `${tone.soft} ${tone.text}` : "bg-white text-board-deep"} pt-2 hover:pt-2.5 coarse:min-h-11`;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex shrink-0 items-end rounded-t-xl px-[9px] pb-2 text-[0.8125rem] font-semibold transition-[padding] coarse:min-w-11 coarse:justify-center ${type ? "capitalize" : ""} ${look}`}
    >
      {children}
    </button>
  );
}
