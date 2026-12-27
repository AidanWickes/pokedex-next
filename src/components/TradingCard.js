"use client";

import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import TypeBadge from "@/components/TypeBadge";
import { artwork, dexNumber, typeStyle } from "@/lib/pokemon";

const SIZES = {
  sm: {
    frame: "rounded-2xl p-1.5",
    face: "rounded-xl p-2.5",
    name: "text-[15px] tracking-tight sm:text-lg sm:tracking-normal",
    small: "text-[11px] sm:text-xs",
    badge: "sm",
    sizes: "(min-width: 1152px) 240px, (min-width: 1024px) 21vw, (min-width: 640px) 28vw, 42vw",
  },
  lg: {
    frame: "rounded-3xl p-2.5",
    face: "rounded-2xl p-4",
    name: "text-2xl",
    small: "text-sm",
    badge: "md",
    sizes: "(min-width: 768px) 340px, 80vw",
  },
};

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

export default function TradingCard({ pokemon, href, size = "sm", preload = false, decorative = false }) {
  const { id, name, types, genus, total } = pokemon;
  const tone = typeStyle(types[0]);
  const s = SIZES[size];
  const Root = href ? Link : "div";

  return (
    <ViewTransition name={`card-${id}`} share="morph" default="none">
      <Root
        href={href}
        aria-hidden={decorative || undefined}
        onPointerMove={tilt}
        onPointerLeave={untilt}
        className={`holo block h-full bg-gradient-to-br shadow-lg shadow-rose-950/20 ${s.frame} ${tone.frame}`}
      >
        <span className={`flex h-full flex-col bg-[#fffaf3] ${s.face}`}>
          <span className="flex items-baseline justify-between gap-2 px-0.5">
            <span className={`truncate font-display font-semibold ${s.name}`}>{name}</span>
            <span className={`shrink-0 tabular-nums text-stone-500 ${s.small}`}>{dexNumber(id)}</span>
          </span>
          <span className={`foil halftone mt-2 block rounded-lg shadow-inner shadow-black/10 ${tone.soft}`}>
            <Image
              src={artwork(id)}
              alt=""
              width={475}
              height={475}
              sizes={s.sizes}
              preload={preload}
              className="aspect-square w-full p-3"
            />
          </span>
          {genus && <span className={`mt-2 truncate px-0.5 text-stone-600 ${s.small}`}>{genus}</span>}
          <span className="mt-auto flex items-center justify-between gap-2 px-0.5 pt-2">
            <span className="flex gap-1">
              {types.map((t) => (
                <TypeBadge key={t} type={t} size={s.badge} />
              ))}
            </span>
            <span className={`hidden text-stone-500 sm:inline ${s.small}`}>
              Total <span className="font-semibold tabular-nums text-stone-800">{total}</span>
            </span>
          </span>
        </span>
      </Root>
    </ViewTransition>
  );
}
