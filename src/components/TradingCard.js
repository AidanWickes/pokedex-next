"use client";

import { ViewTransition } from "react";
import Image, { getImageProps } from "next/image";
import { preload as preloadResource } from "react-dom";
import Link from "next/link";
import TypeBadge from "@/components/TypeBadge";
import { statsFor, typesFor } from "@/lib/games";
import { artwork, dexNumber, typeStyle } from "@/lib/pokemon";
import { useGame } from "@/lib/useGame";

// A gloss die-cut sticker card: white edge (silver foil when rare), the artwork on its
// type's printed colour, and a tinted text panel underneath.
const SIZES = {
  xs: {
    round: "rounded-xl",
    edge: "p-1",
    face: "rounded-lg",
    art: "p-2",
    text: "px-2 pb-2 pt-1.5",
    name: "text-base",
    sizes: "128px",
  },
  // xs from 640px; tighter on phones, so three fit a row at 320px wide (the gym guide).
  "2xs": {
    round: "rounded-xl",
    edge: "p-0.5 sm:p-1",
    face: "rounded-[10px] sm:rounded-lg",
    art: "p-1.5 sm:p-2",
    text: "px-1.5 pb-1.5 pt-1 sm:px-2 sm:pb-2 sm:pt-1.5",
    name: "text-[0.8125rem] sm:text-base",
    badge: "xs",
    sizes: "128px",
  },
  sm: {
    round: "rounded-[18px]",
    edge: "p-1.5",
    face: "rounded-[13px]",
    art: "p-3",
    text: "px-2.5 pb-2.5 pt-2",
    name: "text-[1.0625rem] sm:text-xl",
    small: "text-[0.6875rem] sm:text-xs",
    sizes:
      "(min-width: 1152px) 240px, (min-width: 1024px) 21vw, (min-width: 640px) 28vw, 42vw",
  },
  lg: {
    round: "rounded-[26px]",
    edge: "p-2.5",
    face: "rounded-[18px]",
    art: "p-5",
    text: "px-4 pb-4 pt-3",
    name: "text-3xl",
    small: "text-sm",
    sizes: "(min-width: 768px) 340px, 80vw",
  },
};

const RARITY_LABEL = { legendary: "Legendary", mythical: "Mythical" };

// Each sticker sits a little askew in its slot, always the same way for the same Pokémon.
const tiltOf = (id) => `${(((id * 7) % 5) - 2) * 0.6}deg`;

// `morph` names the sticker for the view-transition morph; a name must be unique on the page.
// Warm the browser cache with the exact artwork variant a sticker will request, so a page
// turned to is fully printed by the time it lands.
export function preloadArt(id, size = "sm") {
  const { props } = getImageProps({
    src: artwork(id),
    alt: "",
    width: 475,
    height: 475,
    sizes: SIZES[size].sizes,
  });
  preloadResource(props.src, {
    as: "image",
    imageSrcSet: props.srcSet,
    imageSizes: props.sizes,
  });
}

export default function TradingCard({
  pokemon,
  href,
  size = "sm",
  preload = false,
  morph = true,
  current = false,
}) {
  const { id, name, genus, rarity } = pokemon;
  // Types as they are in the player's game (Clefairy is Normal before Gen 6).
  const game = useGame();
  const types = typesFor(pokemon, game.gen);
  const total = statsFor(pokemon, game.gen).reduce((sum, [, v]) => sum + v, 0);
  // Not in the player's game: the print fades to grey and says so.
  const absent = pokemon.missingIn?.includes(game.id);
  const tone = typeStyle(types[0]);
  const s = SIZES[size];
  const Root = href ? Link : "div";
  const mini = size === "xs" || size === "2xs";

  const card = (
    <Root
      href={href}
      aria-current={current ? "page" : undefined}
      style={{ "--tilt": tiltOf(id) }}
      className={`sticker block h-full ${s.round} ${current ? "outline outline-[3px] outline-offset-4 outline-board-deep" : ""}`}
    >
      <span
        className={`sticker-body ${s.round} ${s.edge} ${rarity ? "sticker-foil" : "bg-white"}`}
      >
        <span
          className={`flex h-full flex-col overflow-hidden ${s.face} ${tone.soft}`}
        >
          <span
            className={`relative block bg-gradient-to-br ${tone.frame} transition-[filter,opacity] duration-300 motion-reduce:transition-none ${absent ? "opacity-60 grayscale" : ""}`}
          >
            <span aria-hidden="true" className="ben-day absolute inset-0" />
            <Image
              src={artwork(id)}
              alt=""
              width={475}
              height={475}
              sizes={s.sizes}
              preload={preload}
              className={`relative aspect-square w-full drop-shadow-[0_6px_8px_rgb(18_41_106/0.3)] ${s.art}`}
            />
            {!mini && (
              <span
                className={`absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 font-display tabular-nums text-board-deep ${s.small}`}
              >
                {dexNumber(id)}
              </span>
            )}
          </span>
          {absent &&
            (mini ? (
              <span className="sr-only">Not in {game.name}</span>
            ) : (
              <span
                className={`relative -mt-3.5 self-center rounded-full bg-board-deep px-2.5 py-0.5 font-semibold text-white ${s.small}`}
              >
                Not in this game
              </span>
            ))}
          <span className={`flex flex-1 flex-col ${s.text}`}>
            <span
              className={`min-w-0 hyphens-auto break-words font-display leading-tight ${s.name}`}
            >
              {name}
            </span>
            {!mini && (genus || rarity) && (
              <span
                className={`mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 ${s.small}`}
              >
                {genus && <span className="text-board-deep/80">{genus}</span>}
                {rarity && (
                  <span className="foil-label rounded-full px-2 py-0.5 font-semibold text-board-deep">
                    {RARITY_LABEL[rarity]}
                  </span>
                )}
              </span>
            )}
            <span
              className={`mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 ${mini ? "pt-1.5" : "pt-2.5"}`}
            >
              <span className="flex flex-wrap gap-1">
                {types.map((t) => (
                  <TypeBadge
                    key={t}
                    type={t}
                    size={s.badge ?? (size === "lg" ? "md" : "sm")}
                  />
                ))}
              </span>
              {!mini && (
                <span
                  className={`hidden text-board-deep/80 sm:inline ${s.small}`}
                >
                  Total{" "}
                  <span className="font-semibold tabular-nums text-board-deep">
                    {total}
                  </span>
                </span>
              )}
            </span>
          </span>
        </span>
      </span>
    </Root>
  );

  return morph ? (
    <ViewTransition name={`card-${id}`} share="morph" default="none">
      {card}
    </ViewTransition>
  ) : (
    card
  );
}
