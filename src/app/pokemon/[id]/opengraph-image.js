import { ImageResponse } from "next/og";
import { artwork, dexNumber, displayName, getAllPokemon, getPokemon, getSpeciesInfo, typeStyle } from "@/lib/pokemon";
import { DISPLAY, OG_BACKGROUND, OG_SIZE, SANS, loadGoogleFont } from "@/lib/og";

export const alt = "Pokédex entry with artwork, types and species";
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams() {
  const all = await getAllPokemon();
  return all.map(({ id }) => ({ id: String(id) }));
}

const capitalise = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default async function Image({ params }) {
  const { id } = await params;
  const data = await getPokemon(id);
  if (!data) return new Response("Not found", { status: 404 });

  const name = displayName(data.name);
  const number = dexNumber(data.id);
  const types = data.types.map((t) => t.type.name);
  const { genus } = await getSpeciesInfo(data);
  const [display, sans] = await Promise.all([
    loadGoogleFont(DISPLAY, name + "Pokédex"),
    loadGoogleFont(SANS, number + genus + types.map(capitalise).join("")),
  ]);

  return new ImageResponse(
    (
      <div tw="flex h-full w-full items-center" style={{ backgroundImage: OG_BACKGROUND }}>
        <div tw="flex flex-col flex-1 pl-24 pr-8">
          <div style={{ fontFamily: "Inter", fontSize: 34, color: "#57534e" }}>{number}</div>
          <div style={{ fontFamily: "Fraunces", fontSize: name.length > 10 ? 88 : 112, lineHeight: 1.05, color: "#1c1917" }}>
            {name}
          </div>
          {genus && <div style={{ fontFamily: "Inter", fontSize: 38, marginTop: 12, color: "#431407" }}>{genus}</div>}
          <div tw="flex" style={{ marginTop: 32 }}>
            {types.map((t) => (
              <div key={t} tw={`${typeStyle(t).soft} ${typeStyle(t).text} rounded-full px-7 py-2 mr-4`} style={{ fontFamily: "Inter", fontSize: 32 }}>
                {capitalise(t)}
              </div>
            ))}
          </div>
        </div>
        <div tw="flex items-center justify-center rounded-full" style={{ width: 500, height: 500, marginRight: 70, backgroundColor: "rgba(255,255,255,0.55)" }}>
          <img src={artwork(data.id)} width={430} height={430} alt="" />
        </div>
        <div tw="flex absolute" style={{ left: 96, bottom: 48, fontFamily: "Fraunces", fontSize: 34, color: "#431407" }}>
          Pokédex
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
