import colors from "tailwindcss/colors";
import { artwork, dexNumber, typeStyle } from "@/lib/pokemon";

// next/og ignores Tailwind gradient and colour utilities here, so resolve the type's
// classes (e.g. "bg-orange-500") to hex from Tailwind's own palette.
const hex = (cls) => {
  const [, hue, shade] = cls.split("-");
  return colors[hue][shade];
};

// A sticker for share images: white die-cut edge, number chip, artwork on the type's
// dot-screened colour, name strip on the type's tint.
export default function OgSticker({ id, name, type, size, rotate = 0 }) {
  const tone = typeStyle(type);
  return (
    <div tw="flex flex-col bg-white" style={{ padding: size * 0.04, borderRadius: size * 0.1, transform: `rotate(${rotate}deg)`, boxShadow: "0 18px 30px rgba(8,20,60,0.45)" }}>
      <div tw="flex flex-col" style={{ borderRadius: size * 0.07, overflow: "hidden", backgroundColor: hex(tone.soft) }}>
        <div
          tw="flex relative"
          style={{
            backgroundColor: hex(tone.bar),
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 30%, transparent 34%)",
            backgroundSize: `${size * 0.05}px ${size * 0.05}px`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og draws plain <img>, not next/image */}
          <img src={artwork(id)} width={size} height={size} alt="" style={{ padding: size * 0.07 }} />
          <div tw="flex absolute bg-white rounded-full" style={{ top: size * 0.04, left: size * 0.04, padding: `${size * 0.008}px ${size * 0.035}px`, fontFamily: "Lilita One", fontSize: size * 0.07, color: "#12296a" }}>
            {dexNumber(id)}
          </div>
        </div>
        <div tw="flex" style={{ fontFamily: "Lilita One", fontSize: size * 0.13, color: "#12296a", padding: `${size * 0.03}px ${size * 0.06}px ${size * 0.05}px` }}>
          {name}
        </div>
      </div>
    </div>
  );
}
