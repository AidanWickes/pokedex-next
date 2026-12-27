import { ImageResponse } from "next/og";
import OgSticker from "@/components/OgSticker";
import { dexNumber, displayName, getAllPokemon, getPokemon, getSpeciesInfo, typeStyle } from "@/lib/pokemon";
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

  const name = displayName(data.species.name);
  const number = dexNumber(data.id);
  const types = data.types.map((t) => t.type.name);
  const { genus } = await getSpeciesInfo(data);
  const [display, sans] = await Promise.all([
    loadGoogleFont(DISPLAY, name + number + "Pokédex"),
    loadGoogleFont(SANS, genus + types.map(capitalise).join("")),
  ]);

  return new ImageResponse(
    (
      <div tw="flex h-full w-full items-center" style={{ backgroundImage: OG_BACKGROUND }}>
        <div tw="flex flex-col flex-1 pl-20 pr-8">
          <div style={{ fontFamily: "Lilita One", fontSize: name.length > 10 ? 96 : 120, lineHeight: 1.05, color: "#f6c21c" }}>{name}</div>
          {genus && <div style={{ fontFamily: "Inter", fontSize: 38, marginTop: 12, color: "#ffffff" }}>{genus}</div>}
          <div tw="flex" style={{ marginTop: 32 }}>
            {types.map((t) => (
              <div key={t} tw={`${typeStyle(t).solid} text-white rounded-full px-7 py-2 mr-4`} style={{ fontFamily: "Inter", fontSize: 32 }}>
                {capitalise(t)}
              </div>
            ))}
          </div>
        </div>
        <div tw="flex" style={{ marginRight: 80 }}>
          <OgSticker id={data.id} name={name} type={types[0]} size={360} rotate={-3} />
        </div>
        <div tw="flex absolute" style={{ left: 80, bottom: 44, fontFamily: "Lilita One", fontSize: 34, color: "rgba(255,255,255,0.85)" }}>
          Pokédex
        </div>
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
