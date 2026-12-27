const pad = (id) => String(id).padStart(3, "0");

export const artwork = (id) =>
  `https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${pad(id)}.png`;

export const dexNumber = (id) => `#${pad(id)}`;

// PokeAPI slugs that don't title-case into the real name.
const NAMES = {
  "nidoran-f": "Nidoran♀",
  "nidoran-m": "Nidoran♂",
  "mr-mime": "Mr. Mime",
  farfetchd: "Farfetch’d",
};

export const displayName = (slug) =>
  NAMES[slug] ?? slug.charAt(0).toUpperCase() + slug.slice(1);

// Full class strings so Tailwind can see them.
const TYPES = {
  normal: { soft: "bg-stone-100", text: "text-stone-800", bar: "bg-stone-500" },
  fire: { soft: "bg-orange-100", text: "text-orange-800", bar: "bg-orange-500" },
  water: { soft: "bg-blue-100", text: "text-blue-800", bar: "bg-blue-500" },
  electric: { soft: "bg-yellow-100", text: "text-yellow-800", bar: "bg-yellow-400" },
  grass: { soft: "bg-green-100", text: "text-green-800", bar: "bg-green-500" },
  ice: { soft: "bg-cyan-100", text: "text-cyan-800", bar: "bg-cyan-400" },
  fighting: { soft: "bg-red-100", text: "text-red-800", bar: "bg-red-600" },
  poison: { soft: "bg-purple-100", text: "text-purple-800", bar: "bg-purple-500" },
  ground: { soft: "bg-amber-100", text: "text-amber-800", bar: "bg-amber-600" },
  flying: { soft: "bg-sky-100", text: "text-sky-800", bar: "bg-sky-400" },
  psychic: { soft: "bg-fuchsia-100", text: "text-fuchsia-800", bar: "bg-fuchsia-500" },
  bug: { soft: "bg-lime-100", text: "text-lime-800", bar: "bg-lime-500" },
  rock: { soft: "bg-yellow-50", text: "text-yellow-900", bar: "bg-yellow-700" },
  ghost: { soft: "bg-violet-100", text: "text-violet-800", bar: "bg-violet-600" },
  dragon: { soft: "bg-indigo-100", text: "text-indigo-800", bar: "bg-indigo-600" },
  dark: { soft: "bg-zinc-200", text: "text-zinc-800", bar: "bg-zinc-700" },
  steel: { soft: "bg-slate-100", text: "text-slate-800", bar: "bg-slate-500" },
  fairy: { soft: "bg-pink-100", text: "text-pink-800", bar: "bg-pink-400" },
};

export const typeStyle = (type) => TYPES[type] ?? TYPES.normal;

// The original 151, as { id, slug }. Cached forever; Next dedupes repeat calls.
export async function getAllPokemon() {
  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151", {
    cache: "force-cache",
  });
  if (!res.ok) throw new Error("Failed to fetch data");
  const { results } = await res.json();
  return results.map((p, index) => ({ id: index + 1, slug: p.name }));
}

// Match by name ("char") or dex number ("6", "#006", "15" → 15, 150, 151).
export function searchPokemon(pokemon, query) {
  const q = query.trim().toLowerCase();
  if (!q) return pokemon;
  const num = q.replace(/^#?0*/, "");
  return pokemon.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      (/^\d+$/.test(num) && String(p.id).startsWith(num)),
  );
}
