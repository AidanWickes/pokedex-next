// The games a player can pick, newest first. `id` is PokeAPI's version-group slug;
// `gen` decides which types and type chart apply.
export const GAMES = [
  { id: "scarlet-violet", name: "Scarlet & Violet", gen: 9 },
  { id: "legends-arceus", name: "Legends: Arceus", gen: 8 },
  {
    id: "brilliant-diamond-shining-pearl",
    name: "Brilliant Diamond & Shining Pearl",
    gen: 8,
  },
  { id: "sword-shield", name: "Sword & Shield", gen: 8 },
  {
    id: "lets-go-pikachu-lets-go-eevee",
    name: "Let's Go, Pikachu! & Eevee!",
    gen: 7,
  },
  { id: "ultra-sun-ultra-moon", name: "Ultra Sun & Ultra Moon", gen: 7 },
  { id: "sun-moon", name: "Sun & Moon", gen: 7 },
  {
    id: "omega-ruby-alpha-sapphire",
    name: "Omega Ruby & Alpha Sapphire",
    gen: 6,
  },
  { id: "x-y", name: "X & Y", gen: 6 },
  { id: "black-2-white-2", name: "Black 2 & White 2", gen: 5 },
  { id: "black-white", name: "Black & White", gen: 5 },
  { id: "heartgold-soulsilver", name: "HeartGold & SoulSilver", gen: 4 },
  { id: "platinum", name: "Platinum", gen: 4 },
  { id: "diamond-pearl", name: "Diamond & Pearl", gen: 4 },
  { id: "firered-leafgreen", name: "FireRed & LeafGreen", gen: 3 },
  { id: "emerald", name: "Emerald", gen: 3 },
  { id: "ruby-sapphire", name: "Ruby & Sapphire", gen: 3 },
  { id: "crystal", name: "Crystal", gen: 2 },
  { id: "gold-silver", name: "Gold & Silver", gen: 2 },
  { id: "yellow", name: "Yellow", gen: 1 },
  { id: "red-blue", name: "Red & Blue", gen: 1 },
];

// Until a player picks, show the newest games' data.
export const DEFAULT_GAME = GAMES[0];
export const gameById = (id) => GAMES.find((g) => g.id === id) ?? DEFAULT_GAME;

const ROMAN = { i: 1, v: 5, x: 10 };
// "generation-iv" → 4
export function genNumber(name) {
  const digits = name
    .replace("generation-", "")
    .split("")
    .map((c) => ROMAN[c]);
  return digits.reduce(
    (n, d, i) => (d < (digits[i + 1] ?? 0) ? n - d : n + d),
    0,
  );
}

// PokeAPI's past_* lists say "until (and including) generation N it was this".
// The entry that applies to `gen` is the earliest one at or after it; none means today's data.
const pastFor = (past, gen) =>
  past?.filter((p) => p.gen >= gen).sort((a, b) => a.gen - b.gen)[0];

// A Pokémon's types in a generation (Clefairy is Normal until Gen 5, Fairy after).
export const typesFor = (pokemon, gen) =>
  pastFor(pokemon.pastTypes, gen)?.types ?? pokemon.types;

// One attacking type's multipliers against each defending type, from PokeAPI damage relations.
const multipliers = (relations) => {
  const out = {};
  for (const t of relations.double_damage_to) out[t.name] = 2;
  for (const t of relations.half_damage_to) out[t.name] = 0.5;
  for (const t of relations.no_damage_to) out[t.name] = 0;
  return out;
};

// The type chart of a generation: { attacker: { defender: multiplier } }, only types that
// existed then (Dark and Steel arrive in Gen 2, Fairy in Gen 6). `types` is raw PokeAPI /type data.
export function chartFor(types, gen) {
  const chart = {};
  for (const t of types) {
    if (genNumber(t.generation.name) > gen) continue;
    const past = t.past_damage_relations.map((p) => ({
      gen: genNumber(p.generation.name),
      relations: p.damage_relations,
    }));
    chart[t.name] = multipliers(
      pastFor(past, gen)?.relations ?? t.damage_relations,
    );
  }
  return chart;
}

// How hard each attacking type hits a Pokémon of `defending` types, grouped the way a player
// asks: what is it weak to, what does it resist, what can't touch it.
export function matchups(defending, chart) {
  const result = { weak: [], resist: [], immune: [] };
  for (const [attacker, against] of Object.entries(chart)) {
    const x = defending.reduce((m, d) => m * (against[d] ?? 1), 1);
    if (x === 0) result.immune.push({ type: attacker, x });
    else if (x > 1) result.weak.push({ type: attacker, x });
    else if (x < 1) result.resist.push({ type: attacker, x });
  }
  result.weak.sort((a, b) => b.x - a.x);
  result.resist.sort((a, b) => a.x - b.x);
  return result;
}
