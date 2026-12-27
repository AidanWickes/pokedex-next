// next/og can't read WOFF2, but Google Fonts serves TTF to unknown browsers.
// `text` subsets the font to just the characters drawn.
export async function loadGoogleFont(spec, text) {
  const url = `https://fonts.googleapis.com/css2?family=${spec}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" }, cache: "force-cache" })).text();
  const src = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
  if (!src) throw new Error(`No TTF from Google Fonts for ${spec}`);
  return (await fetch(src, { cache: "force-cache" })).arrayBuffer();
}

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_BACKGROUND = "radial-gradient(circle at 30% 0%, #2f55b5, #1b3a8c 60%, #12296a)"; // the album board
export const DISPLAY = "Lilita+One";
export const SANS = "Inter:wght@500";
