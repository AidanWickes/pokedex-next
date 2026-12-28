import { GAMES } from "./games.js";

// How a Pokémon evolves in the player's game, from PokeAPI's evolution_details.
//
// The rule. Each entry names the version group it was introduced in, and `is_default`
// marks the general method; other entries are one game's own way or tied to a place.
// For a game, among the entries introduced by then (DLC counts as its base game):
// 1. If the game has entries of its own, use those (Brilliant Diamond's Magnezone:
//    Thunder Stone or Mt. Coronet; Legends: Arceus's Steelix: use a Metal Coat).
// 2. Else entries tied to a region (`region`) or place (`location`) apply where the game's
//    regions contain it (Platinum keeps Diamond's Mt. Coronet; Black 2 keeps Chargestone
//    Cave); a whole-region entry replaces the general method (Alola's night-only Marowak).
// 3. Plus the general method: the defaults of the latest version group, or failing that
//    the latest version group's entries (Diamond's Milotic: Ruby's high Beauty).
// 4. Nothing fits (the Pokémon can't evolve in that game, or is newer than it): show the
//    method without a game filter, from the defaults.
// Entries only about a regional form (Alolan Sandshrew + Ice Stone) are left out when the
// link has others, since the page shows the species' usual form.
// Limits: PokeAPI lists a game's own entries for most changed games but not all, so a
// game it skips gets the latest earlier method; personality-based splits (Wurmple),
// natures (Toxtricity) and Alcremie's sweets and spins aren't spelled out.

// Release order of the picker's games (GAMES is newest first).
const ORDER = Object.fromEntries(GAMES.map((g, i) => [g.id, GAMES.length - i]));
const DLC = {
  "the-isle-of-armor": "sword-shield",
  "the-crown-tundra": "sword-shield",
  "the-teal-mask": "scarlet-violet",
  "the-indigo-disk": "scarlet-violet",
};
const groupOf = (d) => DLC[d.version_group?.name] ?? d.version_group?.name;
// ponytail: regional forms spotted by their name suffix; add a region when a new one ships.
const REGIONAL = /-(alola|galar|hisui|paldea)\b/;
const regionalForm = (d) =>
  !d.region &&
  [d.required_pokemon_form, d.evolved_pokemon_form].some((f) =>
    REGIONAL.test(f?.name),
  );

// The entries that apply in `gameId`. `regions` are the game's region slugs;
// `regionOf` maps a location slug to its region.
export function detailsFor(details, gameId, regions = [], regionOf = {}) {
  const usual = details.filter((d) => !regionalForm(d));
  const list = usual.length ? usual : details;
  const known = list.filter((d) => ORDER[groupOf(d)] <= ORDER[gameId]);
  const own = known.filter((d) => groupOf(d) === gameId);
  if (own.length) return own;
  const scoped = known.filter((d) =>
    regions.includes(d.region?.name ?? regionOf[d.location?.name]),
  );
  if (scoped.some((d) => d.region)) return scoped.filter((d) => d.region);
  const general = known.filter((d) => !d.region && !d.location);
  const pool = general.some((d) => d.is_default)
    ? general.filter((d) => d.is_default)
    : general;
  const latest = Math.max(...pool.map((d) => ORDER[groupOf(d)]));
  const picked = [
    ...scoped,
    ...pool.filter((d) => ORDER[groupOf(d)] === latest),
  ];
  if (picked.length) return picked;
  const defaults = list.filter((d) => d.is_default && !d.region);
  return defaults.length ? defaults : list;
}

const titleCase = (slug) =>
  slug.replace(/(^|-)(\w)/g, (_, dash, c) => (dash && " ") + c.toUpperCase());
const a = (word) => `${/^[aeiou]/i.test(word) ? "an" : "a"} ${word}`;
const TIMES = {
  day: "during the day",
  night: "at night",
  dusk: "at dusk",
  "full-moon": "under a full moon",
};
const STATS = {
  1: "Attack is higher than Defense",
  "-1": "Attack is lower than Defense",
  0: "Attack and Defense are equal",
};

// What the player does, before any conditions: "Level 36", "Trade", "Use a Thunder Stone".
function baseOf(d, t, place, name) {
  if (t === "level-up" || t === "in-battle-level-up")
    return d.min_level ? `Level ${d.min_level}` : "Level up";
  if (t === "trade") return "Trade";
  if (t === "use-item") return `Use ${a(name("item", d.item))}`;
  if (t === "spin") return "Spin around holding a Sweet";
  if (t === "shed")
    return "Evolve Nincada with a spare party slot and a Poké Ball";
  if (t === "take-damage")
    return `Lose at least ${d.min_damage_taken} HP, then go to ${place}`;
  if (t === "recoil-damage")
    return `Take at least ${d.min_damage_taken} recoil damage`;
  if (d.used_move)
    return `Use ${name("move", d.used_move)} ${d.min_move_count} times`;
  return d.trigger ? name("evolution-trigger", d.trigger) : "";
}

// One entry in plain words: "Level up with high friendship during the day".
// `names` maps "item/metal-coat" (and move, location, type, pokemon-species,
// evolution-trigger) to English names.
export function describe(d, names = {}, anyGender = false) {
  const name = (kind, ref) =>
    names[`${kind}/${ref.name}`] ?? titleCase(ref.name);
  const t = d.trigger?.name ?? "";
  const place = d.location && name("location", d.location);
  return [
    baseOf(d, t, place, name),
    t.endsWith("-style-move") && `in ${t.split("-")[0]} style`,
    d.held_item && t !== "spin" && `holding ${a(name("item", d.held_item))}`,
    d.trade_species && `for ${a(name("pokemon-species", d.trade_species))}`,
    d.known_move && `knowing ${name("move", d.known_move)}`,
    d.known_move_type &&
      `knowing ${a(name("type", d.known_move_type))}-type move`,
    d.min_happiness && "with high friendship",
    d.min_affection && "with high affection",
    d.min_beauty && "with high Beauty",
    d.party_species &&
      `with ${a(name("pokemon-species", d.party_species))} in the party`,
    d.party_type &&
      `with ${a(name("type", d.party_type))}-type Pokémon in the party`,
    place &&
      t !== "take-damage" &&
      (d.near_special_rock
        ? `near the special rock in ${place}`
        : `at ${place}`),
    d.min_steps && `after walking ${d.min_steps.toLocaleString("en")} steps`,
    d.needs_overworld_rain && "in the rain",
    d.turn_upside_down && "with the console upside down",
    d.needs_multiplayer && "in Union Circle",
    t !== "spin" && TIMES[d.time_of_day],
    d.relative_physical_stats != null &&
      `, if ${STATS[d.relative_physical_stats]}`,
    d.gender && !anyGender && `, if ${d.gender === 1 ? "female" : "male"}`,
  ]
    .filter(Boolean)
    .join(" ")
    .replaceAll(" ,", ",");
}

// Every way that works in the game, joined with "or". When both genders evolve
// (Meowstic's forms), gender isn't a condition.
export function methodIn(
  details,
  gameId,
  { names, regions = {}, regionOf } = {},
) {
  const picked = detailsFor(details, gameId, regions[gameId], regionOf);
  const anyGender =
    new Set(picked.map((d) => d.gender).filter(Boolean)).size > 1;
  return [...new Set(picked.map((d) => describe(d, names, anyGender)))].join(
    " or ",
  );
}

// The method in every game: one string when it's the same everywhere, else { [gameId]: method }.
export function methodByGame(details, lookup) {
  const byGame = Object.fromEntries(
    GAMES.map((g) => [g.id, methodIn(details, g.id, lookup)]),
  );
  const ways = new Set(Object.values(byGame));
  return ways.size === 1 ? [...ways][0] : byGame;
}

export const pickMethod = (how, gameId) =>
  typeof how === "string" ? how : how?.[gameId] ?? "";
