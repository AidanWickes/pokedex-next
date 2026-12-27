"use client";

import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import TypeBadge from "@/components/TypeBadge";
import { artwork, dexNumber, typeStyle } from "@/lib/pokemon";

const SIZES = {
  xs: {
    frame: "rounded-xl p-1",
    face: "rounded-lg p-1.5",
    name: "text-sm",
    art: "p-1.5",
    sizes: "128px",
  },
  sm: {
    frame: "rounded-2xl p-1.5",
    face: "rounded-xl p-2.5",
    name: "text-[0.9375rem] tracking-tight sm:text-lg sm:tracking-normal",
    small: "text-[0.6875rem] sm:text-xs",
    art: "p-3",
    sizes: "(min-width: 1152px) 240px, (min-width: 1024px) 21vw, (min-width: 640px) 28vw, 42vw",
  },
  lg: {
    frame: "rounded-3xl p-2.5",
    face: "rounded-2xl p-4",
    name: "text-2xl",
    small: "text-sm",
    art: "p-3",
    sizes: "(min-width: 768px) 340px, 80vw",
  },
};

const RARE_FRAME = "from-yellow-100 via-amber-400 to-yellow-600";
const RARITY_LABEL = { legendary: "Legendary", mythical: "Mythical" };

// Tilt toward the pointer and move the foil sheen with it (CSS reads the variables).
function tilt(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--rx", `${(x - 0.5) * 14}deg`);
  el.style.setProperty("--ry", `${(0.5 - y) * 14}deg`);
  el.style.setProperty("--px", `${x * 100}%`);
  el.style.setProperty("--py", `${y * 100}%`);
}

function untilt(e) {
  for (const p of ["--rx", "--ry", "--px", "--py"]) e.currentTarget.style.removeProperty(p);
}

// `morph` names the card for the view-transition morph; a name must be unique on the page.
export default function TradingCard({ pokemon, href, size = "sm", preload = false, decorative = false, morph = true, current = false }) {
  const { id, name, types, genus, rarity, total } = pokemon;
  const tone = typeStyle(types[0]);
  const s = SIZES[size];
  const Root = href ? Link : "div";
  const mini = size === "xs";

  const card = (
    <Root
      href={href}
      aria-hidden={decorative || undefined}
      aria-current={current ? "page" : undefined}
      onPointerMove={tilt}
      onPointerLeave={untilt}
      className={`holo block h-full bg-gradient-to-br shadow-lg shadow-rose-950/20 ${rarity ? "holo-rare" : ""} ${current ? "ring-2 ring-stone-900 ring-offset-2 ring-offset-white" : ""} ${s.frame} ${rarity ? RARE_FRAME : tone.frame}`}
    >
      <span className={`flex h-full flex-col bg-card-cream ${s.face}`}>
        <span className="flex flex-wrap items-baseline justify-between gap-x-2 px-0.5">
          <span className={`min-w-0 hyphens-auto break-words font-display font-semibold ${s.name}`}>{name}</span>
          {!mini && <span className={`shrink-0 tabular-nums text-stone-500 ${s.small}`}>{dexNumber(id)}</span>}
        </span>
        <span className={`foil halftone block rounded-lg shadow-inner shadow-black/10 ${mini ? "mt-1" : "mt-2"} ${tone.soft}`}>
          <Image src={artwork(id)} alt="" width={475} height={475} sizes={s.sizes} preload={preload} className={`aspect-square w-full ${s.art}`} />
        </span>
        {!mini && (genus || rarity) && (
          <span className={`mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 px-0.5 ${s.small}`}>
            <span className="text-stone-600">{genus}</span>
            {rarity && (
              <span className="shrink-0 rounded-full bg-gradient-to-r from-yellow-200 to-amber-300 px-2 py-0.5 font-semibold text-amber-950">
                {RARITY_LABEL[rarity]}
              </span>
            )}
          </span>
        )}
        <span className={`mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 px-0.5 ${mini ? "pt-1.5" : "pt-2"}`}>
          <span className="flex flex-wrap gap-1">
            {types.map((t) => (
              <TypeBadge key={t} type={t} size={size === "lg" ? "md" : "sm"} />
            ))}
          </span>
          {!mini && (
            <span className={`hidden text-stone-500 sm:inline ${s.small}`}>
              Total <span className="font-semibold tabular-nums text-stone-800">{total}</span>
            </span>
          )}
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
