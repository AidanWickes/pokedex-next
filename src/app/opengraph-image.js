import { ImageResponse } from "next/og";
import OgSticker from "@/components/OgSticker";
import { DISPLAY, OG_BACKGROUND, OG_SIZE, SANS, loadGoogleFont } from "@/lib/og";

export const alt = "Pokédex: every Pokémon as a sticker album, for the game you’re playing";
export const size = OG_SIZE;
export const contentType = "image/png";

const TITLE = "Pokédex";
const SUBTITLE = "Every Pokémon, for the game you’re playing";
const STARTERS = [
  { id: 1, name: "Bulbasaur", type: "grass", rotate: -5, top: 70, left: 640 },
  { id: 4, name: "Charmander", type: "fire", rotate: 3, top: 150, left: 820 },
  { id: 7, name: "Squirtle", type: "water", rotate: -2, top: 250, left: 990 },
];

export default async function Image() {
  const [display, sans] = await Promise.all([
    loadGoogleFont(DISPLAY, TITLE + STARTERS.map((s) => s.name).join("") + "#0123456789"),
    loadGoogleFont(SANS, SUBTITLE),
  ]);

  return new ImageResponse(
    (
      <div tw="flex h-full w-full items-center" style={{ backgroundImage: OG_BACKGROUND }}>
        <div tw="flex flex-col pl-20">
          <div style={{ fontFamily: "Lilita One", fontSize: 150, lineHeight: 1, color: "#f6c21c" }}>{TITLE}</div>
          <div style={{ fontFamily: "Inter", fontSize: 40, marginTop: 24, color: "#ffffff" }}>{SUBTITLE}</div>
        </div>
        {STARTERS.map((s) => (
          <div key={s.id} tw="flex absolute" style={{ top: s.top, left: s.left }}>
            <OgSticker id={s.id} name={s.name} type={s.type} size={170} rotate={s.rotate} />
          </div>
        ))}
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Lilita One", data: display, weight: 400 },
        { name: "Inter", data: sans, weight: 500 },
      ],
    },
  );
}
