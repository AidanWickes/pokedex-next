import { ImageResponse } from "next/og";
import { artwork } from "@/lib/pokemon";
import { DISPLAY, OG_BACKGROUND, OG_SIZE, SANS, loadGoogleFont } from "@/lib/og";

export const alt = "Pokédex: all 151 original Pokémon";
export const size = OG_SIZE;
export const contentType = "image/png";

const TITLE = "Pokédex";
const SUBTITLE = "All 151 original Pokémon";

export default async function Image() {
  const [display, sans] = await Promise.all([loadGoogleFont(DISPLAY, TITLE), loadGoogleFont(SANS, SUBTITLE)]);

  return new ImageResponse(
    (
      <div tw="flex h-full w-full items-center" style={{ backgroundImage: OG_BACKGROUND }}>
        <div tw="flex flex-col pl-24">
          <div style={{ fontFamily: "Fraunces", fontSize: 150, lineHeight: 1, color: "#1c1917" }}>{TITLE}</div>
          <div style={{ fontFamily: "Inter", fontSize: 40, marginTop: 24, color: "#431407" }}>{SUBTITLE}</div>
        </div>
        <div tw="flex flex-col absolute" style={{ right: 60, top: 40 }}>
          {[1, 4, 7].map((id, i) => (
            <img key={id} src={artwork(id)} width={190} height={190} alt="" style={{ marginLeft: i === 1 ? 0 : 150 }} />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: display, weight: 600 },
        { name: "Inter", data: sans, weight: 500 },
      ],
    },
  );
}
