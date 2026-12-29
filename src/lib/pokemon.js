import {
  GAMES,
  OWN_DATA,
  STAT_NAMES,
  catchRows,
  chartFor,
  genNumber,
  learnset,
  matchups,
  missingFrom,
  typesFor,
} from "./games.js";
import { methodByGame } from "./evolution.js";

const pad = (id) => String(id).padStart(3, "0");

export const artwork = (id) =>
  `https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${pad(id)}.png`;

export const dexNumber = (id) => `#${pad(id)}`;

// Stickers per album page. The album runs in Pokédex order, so #n sits on page ceil(n / PAGE_SIZE).
export const PAGE_SIZE = 12;

// Species slugs that don't title-case into the English name (checked against all 1025).
const NAMES = {
  "nidoran-f": "Nidoran♀",
  "nidoran-m": "Nidoran♂",
  farfetchd: "Farfetch’d",
  "mr-mime": "Mr. Mime",
  "ho-oh": "Ho-Oh",
  "mime-jr": "Mime Jr.",
  "porygon-z": "Porygon-Z",
  flabebe: "Flabébé",
  "type-null": "Type: Null",
  "jangmo-o": "Jangmo-o",
  "hakamo-o": "Hakamo-o",
  "kommo-o": "Kommo-o",
  sirfetchd: "Sirfetch’d",
  "mr-rime": "Mr. Rime",
  "wo-chien": "Wo-Chien",
  "chien-pao": "Chien-Pao",
  "ting-lu": "Ting-Lu",
  "chi-yu": "Chi-Yu",
};

// Takes a species slug ("iron-moth"), not a Pokémon slug, which can carry a form ("deoxys-normal").
export const displayName = (slug) => NAMES[slug] ?? titleCase(slug);

// Full class strings so Tailwind can see them. `frame` is a gradient (pair with bg-gradient-*);
// `solid` is the type's printed ink, for white text.
const TYPES = {
  normal: {
    soft: "bg-stone-100",
    text: "text-stone-800",
    bar: "bg-stone-500",
    solid: "bg-stone-800",
    frame: "from-stone-300 to-stone-500",
  },
  fire: {
    soft: "bg-orange-100",
    text: "text-orange-800",
    bar: "bg-orange-500",
    solid: "bg-orange-800",
    frame: "from-amber-300 to-red-500",
  },
  water: {
    soft: "bg-blue-100",
    text: "text-blue-800",
    bar: "bg-blue-500",
    solid: "bg-blue-800",
    frame: "from-sky-300 to-blue-600",
  },
  electric: {
    soft: "bg-yellow-100",
    text: "text-yellow-800",
    bar: "bg-yellow-400",
    solid: "bg-yellow-800",
    frame: "from-yellow-200 to-amber-400",
  },
  grass: {
    soft: "bg-green-100",
    text: "text-green-800",
    bar: "bg-green-500",
    solid: "bg-green-800",
    frame: "from-lime-300 to-green-600",
  },
  ice: {
    soft: "bg-cyan-100",
    text: "text-cyan-800",
    bar: "bg-cyan-400",
    solid: "bg-cyan-800",
    frame: "from-cyan-100 to-sky-400",
  },
  fighting: {
    soft: "bg-red-100",
    text: "text-red-800",
    bar: "bg-red-600",
    solid: "bg-red-800",
    frame: "from-orange-400 to-red-700",
  },
  poison: {
    soft: "bg-purple-100",
    text: "text-purple-800",
    bar: "bg-purple-500",
    solid: "bg-purple-800",
    frame: "from-fuchsia-300 to-purple-600",
  },
  ground: {
    soft: "bg-amber-100",
    text: "text-amber-800",
    bar: "bg-amber-600",
    solid: "bg-amber-800",
    frame: "from-amber-200 to-yellow-700",
  },
  flying: {
    soft: "bg-sky-100",
    text: "text-sky-800",
    bar: "bg-sky-400",
    solid: "bg-sky-800",
    frame: "from-sky-200 to-indigo-400",
  },
  psychic: {
    soft: "bg-fuchsia-100",
    text: "text-fuchsia-800",
    bar: "bg-fuchsia-500",
    solid: "bg-fuchsia-800",
    frame: "from-pink-300 to-fuchsia-600",
  },
  bug: {
    soft: "bg-lime-100",
    text: "text-lime-800",
    bar: "bg-lime-500",
    solid: "bg-lime-800",
    frame: "from-lime-200 to-lime-600",
  },
  rock: {
    soft: "bg-yellow-50",
    text: "text-yellow-900",
    bar: "bg-yellow-700",
    solid: "bg-yellow-900",
    frame: "from-yellow-500 to-stone-600",
  },
  ghost: {
    soft: "bg-violet-100",
    text: "text-violet-800",
    bar: "bg-violet-600",
    solid: "bg-violet-800",
    frame: "from-violet-400 to-indigo-800",
  },
  dragon: {
    soft: "bg-indigo-100",
    text: "text-indigo-800",
    bar: "bg-indigo-600",
    solid: "bg-indigo-800",
    frame: "from-indigo-400 to-violet-700",
  },
  dark: {
    soft: "bg-zinc-200",
    text: "text-zinc-800",
    bar: "bg-zinc-700",
    solid: "bg-zinc-800",
    frame: "from-zinc-500 to-zinc-800",
  },
  steel: {
    soft: "bg-slate-100",
    text: "text-slate-800",
    bar: "bg-slate-500",
    solid: "bg-slate-800",
    frame: "from-slate-200 to-slate-500",
  },
  fairy: {
    soft: "bg-pink-100",
    text: "text-pink-800",
    bar: "bg-pink-400",
    solid: "bg-pink-800",
    frame: "from-pink-200 to-rose-400",
  },
};

export const typeStyle = (type) => TYPES[type] ?? TYPES.normal;
export const TYPE_NAMES = Object.keys(TYPES);

const API = "https://pokeapi.co/api/v2";

// PokeAPI data never changes, so cache it forever. Returns null on 404.
// The build makes thousands of these calls, and a single connect timeout used to fail the whole
// deploy, so network errors and 5xx/429 answers get two more tries, 0.5s then 1s apart.
async function getJson(url, tries = 3) {
  let res;
  try {
    res = await fetch(url, { cache: "force-cache" });
  } catch (err) {
    if (tries <= 1) throw err;
  }
  if (res?.status === 404) return null;
  if (res?.ok) return res.json();
  const retryable = !res || res.status === 429 || res.status >= 500;
  if (!retryable || tries <= 1)
    throw new Error(`PokeAPI ${res.status}: ${url}`);
  await new Promise((r) => setTimeout(r, 500 * (4 - tries)));
  return getJson(url, tries - 1);
}

export const getPokemon = (idOrName) =>
  getJson(
    `${API}/pokemon/${encodeURIComponent(String(idOrName).toLowerCase())}`,
  );

// Every species in National Dex order, as { id, slug }.
export async function getAllPokemon() {
  const { results } = await getJson(`${API}/pokemon-species?limit=10000`);
  return results.map((p) => ({ id: idFromUrl(p.url), slug: p.name }));
}

// Genus, latest English Pokédex entry and evolution stages for a Pokémon.
const english = (list) => list.filter((e) => e.language.name === "en");

const rarityOf = (species) =>
  species.is_mythical ? "mythical" : species.is_legendary ? "legendary" : "";

// What a card needs from the species: "Flame Pokémon" and "legendary"/"mythical"/"".
export async function getCardSpecies(pokemon) {
  const species = await getJson(pokemon.species.url);
  return {
    genus: english(species.genera)[0]?.genus ?? "",
    rarity: rarityOf(species),
  };
}

export async function getSpeciesInfo(pokemon) {
  const species = await getJson(pokemon.species.url);
  const chain = await getJson(species.evolution_chain.url);
  return {
    genus: english(species.genera)[0]?.genus ?? "",
    rarity: rarityOf(species),
    gen: genNumber(species.generation.name),
    flavor:
      english(species.flavor_text_entries)
        .at(-1)
        ?.flavor_text.replace(/\s+/g, " ")
        .trim() ?? "",
    stages: evolutionStages(chain.chain, await evolutionLookup(chain.chain)),
  };
}

const titleCase = (slug) =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const idFromUrl = (url) => Number(url.split("/").at(-2));

// What evolution.js needs to word a chain's methods per game: English names of the items,
// moves, places, types, species and triggers it mentions, each place's region and each game's regions.
async function evolutionLookup(root) {
  const links = (n) => [n, ...n.evolves_to.flatMap(links)];
  const refs = [
    ...new Set(
      links(root)
        .flatMap((n) => n.evolution_details)
        .flatMap((d) =>
          Object.entries({
            item: [d.item, d.held_item],
            move: [d.known_move, d.used_move],
            location: [d.location],
            type: [d.known_move_type, d.party_type],
            "pokemon-species": [d.trade_species, d.party_species],
            "evolution-trigger": [d.trigger],
          }).flatMap(([kind, list]) =>
            list.filter(Boolean).map((r) => `${kind}/${r.name}`),
          ),
        ),
    ),
  ];
  const [things, groups] = await Promise.all([
    Promise.all(refs.map((r) => getJson(`${API}/${r}`))),
    Promise.all(GAMES.map((g) => getJson(`${API}/version-group/${g.id}`))),
  ]);
  return {
    names: Object.fromEntries(
      refs.map((r, i) => [r, english(things[i]?.names ?? [])[0]?.name]),
    ),
    regionOf: Object.fromEntries(
      refs.flatMap((r, i) =>
        r.startsWith("location/")
          ? [[r.slice(9), things[i]?.region?.name]]
          : [],
      ),
    ),
    regions: Object.fromEntries(
      GAMES.map((g, i) => [g.id, groups[i].regions.map((r) => r.name)]),
    ),
  };
}

// Flatten PokeAPI's evolution tree into stages: [[Eevee], [Vaporeon, Jolteon, ...]], each with
// how it evolves from the stage before in every game (evolution.js methodByGame).
export function evolutionStages(root, lookup) {
  const stages = [];
  for (
    let level = [root];
    level.length;
    level = level.flatMap((n) => n.evolves_to)
  ) {
    stages.push(
      level.map((n) => ({
        id: idFromUrl(n.species.url),
        slug: n.species.name,
        how: methodByGame(n.evolution_details, lookup),
      })),
    );
  }
  return stages;
}

const typeNames = (list) => list.map((t) => t.type.name);

// The fields a trading card shows. `pastTypes` and `pastStats` (only when they changed over
// the years) let it show the types and stats of the player's game: see typesFor and statsFor.
export const cardData = (pokemon, { genus = "", rarity = "" } = {}) => ({
  id: pokemon.id,
  name: displayName(pokemon.species.name),
  types: typeNames(pokemon.types),
  ...(pokemon.past_types?.length && {
    pastTypes: pokemon.past_types.map((p) => ({
      gen: genNumber(p.generation.name),
      types: typeNames(p.types),
    })),
  }),
  stats: STAT_NAMES.map(
    (name) => pokemon.stats.find((s) => s.stat.name === name).base_stat,
  ),
  ...(pokemon.past_stats?.length && {
    pastStats: pokemon.past_stats.map((p) => ({
      gen: genNumber(p.generation.name),
      stats: Object.fromEntries(p.stats.map((s) => [s.stat.name, s.base_stat])),
    })),
  }),
  genus,
  rarity,
});

// Every battle type's PokeAPI data (not Stellar, the Tera-only type, or the placeholder types).
async function getTypes() {
  const { results } = await getJson(`${API}/type?limit=100`);
  return Promise.all(
    results.filter((t) => TYPES[t.name]).map((t) => getJson(t.url)),
  );
}

// A card's type matchups in every generation the game picker offers: { [gen]: { weak, resist, immune } }.
// Each generation's type chart, for the team builder.
export async function getCharts() {
  const types = await getTypes();
  const gens = [...new Set(GAMES.map((g) => g.gen))];
  return Object.fromEntries(gens.map((gen) => [gen, chartFor(types, gen)]));
}

// Every Pokémon as an album card, with the games it's missing from.
export async function getAlbum() {
  const all = await getAllPokemon();
  return Promise.all(
    all.map(async ({ id }) => {
      const data = await getPokemon(id);
      return {
        ...cardData(data, await getCardSpecies(data)),
        missingIn: await getMissingIn(id),
      };
    }),
  );
}

export async function getMatchups(card) {
  const types = await getTypes();
  const gens = [...new Set(GAMES.map((g) => g.gen))];
  return Object.fromEntries(
    gens.map((gen) => [
      gen,
      matchups(typesFor(card, gen), chartFor(types, gen)),
    ]),
  );
}

const encountersOf = (id) => getJson(`${API}/pokemon/${id}/encounters`);

// Versions PokeAPI has any location data for, across the album (newer games have none yet).
let coverage;
function getCoverage() {
  coverage ??= getAllPokemon()
    .then((all) => Promise.all(all.map(({ id }) => encountersOf(id))))
    .then(
      (lists) =>
        new Set(
          lists
            .flat()
            .flatMap((e) => e.version_details.map((v) => v.version.name)),
        ),
    );
  return coverage;
}

// Location slugs, longest first, so an area ("cerulean-cave-1f") finds its own location.
let locations;
const getLocations = () =>
  (locations ??= getJson(`${API}/location?limit=10000`).then(({ results }) =>
    results.map((l) => l.name).sort((a, b) => b.length - a.length),
  ));

// "cerulean-cave-1f" → "Cerulean Cave · 1F", from the location's English name (the area's
// own names are unreliable: Route 24's area is called "Road 24").
async function placeName(area) {
  const slug = (await getLocations()).find(
    (l) => area === l || area.startsWith(`${l}-`),
  );
  if (!slug) return titleCase(area);
  const location = await getJson(`${API}/location/${slug}`);
  const name = english(location?.names ?? [])[0]?.name ?? titleCase(slug);
  const rest = area.slice(slug.length + 1);
  if (!rest || rest === "area") return name;
  return `${name} · ${/^b?\d+f$/.test(rest) ? rest.toUpperCase() : titleCase(rest)}`;
}

// "time-morning" → "Morning", from PokeAPI's English name for the condition.
async function conditionName(slug) {
  const value = await getJson(`${API}/encounter-condition-value/${slug}`);
  return english(value?.names ?? [])[0]?.name ?? titleCase(slug);
}

// Where to catch a Pokémon in every game the picker offers: { [gameId]: catchRows result }.
export async function getWhereToFind(id) {
  const [encounters, covered] = await Promise.all([
    encountersOf(id),
    getCoverage(),
  ]);
  const areas = [...new Set(encounters.map((e) => e.location_area.name))];
  const conditions = [
    ...new Set(
      encounters.flatMap((e) =>
        e.version_details.flatMap((v) =>
          v.encounter_details.flatMap((d) =>
            d.condition_values.map((c) => c.name),
          ),
        ),
      ),
    ),
  ];
  const [places, conditionNames] = await Promise.all([
    Promise.all(areas.map(placeName)),
    Promise.all(conditions.map(conditionName)),
  ]);
  const lookup = {
    covered,
    place: (slug) => places[areas.indexOf(slug)],
    condition: (slug) => conditionNames[conditions.indexOf(slug)],
  };
  return Object.fromEntries(
    GAMES.map((game) => [game.id, catchRows(encounters, game, lookup)]),
  );
}

// A version group's generation ("x-y" → 6), for reading moves' past values.
const gameGen = Object.fromEntries(GAMES.map((g) => [g.id, g.gen]));
async function versionGroupGen(slug) {
  gameGen[slug] ??= getJson(`${API}/version-group/${slug}`).then((g) =>
    genNumber(g.generation.name),
  );
  return gameGen[slug];
}

// "tm24" → "TM24", from a machine resource.
const machineLabel = (url) =>
  getJson(url).then((m) => m.item.name.toUpperCase());

// The moves a Pokémon learns in every game the picker offers. Move rows repeat across games,
// so each distinct move version is sent once: { moves: [move], byGame: { [gameId]:
// { status, level: [[i, level]], machine: [[i, "TM24"]], egg: [[i]], tutor: [[i]] } } }, i indexing moves.
export async function getMoves(pokemon) {
  const gameIds = new Set(GAMES.map((g) => g.id));
  const learned = pokemon.moves.filter((m) =>
    m.version_group_details.some((d) => gameIds.has(d.version_group.name)),
  );
  const resolved = (
    await Promise.all(
      learned.map(async ({ move, version_group_details }) => {
        // By name: PokeAPI answers some numbered move URLs (/move/520/) with an empty "OK".
        const data = await getJson(`${API}/move/${move.name}`);
        if (!data?.id) return null;
        const byMachine = new Set(
          version_group_details
            .filter((d) => d.move_learn_method.name === "machine")
            .map((d) => d.version_group.name),
        );
        const [past, machines] = await Promise.all([
          Promise.all(
            data.past_values.map(async (v) => ({
              gen: await versionGroupGen(v.version_group.name),
              type: v.type?.name ?? null,
              power: v.power,
              accuracy: v.accuracy,
              pp: v.pp,
            })),
          ),
          Promise.all(
            data.machines
              .filter((m) => byMachine.has(m.version_group.name))
              .map(async (m) => [
                m.version_group.name,
                await machineLabel(m.machine.url),
              ]),
          ),
        ]);
        return [
          move.name,
          {
            name: english(data.names)[0]?.name ?? titleCase(move.name),
            type: data.type.name,
            power: data.power,
            accuracy: data.accuracy,
            pp: data.pp,
            damageClass: data.damage_class.name,
            past,
            machines: Object.fromEntries(machines),
          },
        ];
      }),
    )
  ).filter(Boolean);
  const info = Object.fromEntries(resolved);
  const known = learned.filter(({ move }) => info[move.name]);

  const moves = [];
  const index = new Map();
  const keyOf = (row) => {
    const { level, machine, ...move } = row;
    const key = JSON.stringify(move);
    if (!index.has(key)) index.set(key, moves.push(move) - 1);
    return index.get(key);
  };
  const byGame = {};
  for (const game of GAMES) {
    const set = learnset(known, game, (slug) => info[slug]);
    byGame[game.id] =
      set.status === "found"
        ? {
            status: "found",
            level: set.level.map((r) => [keyOf(r), r.level]),
            machine: set.machine.map((r) => [keyOf(r), r.machine]),
            egg: set.egg.map((r) => [keyOf(r)]),
            tutor: set.tutor.map((r) => [keyOf(r)]),
          }
        : set;
  }
  return { moves, byGame };
}

// Each game's Pokédex as a set of species ids (Sword & Shield and Scarlet & Violet include their DLC dexes).
let dexes;
function getDexes() {
  dexes ??= Promise.all(
    GAMES.map(async (game) => {
      const group = await getJson(`${API}/version-group/${game.id}`);
      const lists = await Promise.all(
        group.pokedexes.map((d) => getJson(d.url)),
      );
      return [
        game.id,
        new Set(
          lists.flatMap((d) =>
            d.pokemon_entries.map((e) => idFromUrl(e.pokemon_species.url)),
          ),
        ),
      ];
    }),
  ).then(Object.fromEntries);
  return dexes;
}

// The games a Pokémon is in on its own: in the game's Pokédex, found anywhere in it (Black &
// White's dex has none of the original 151, but some turn up after the story), or, in the games
// whose data holds only their own Pokémon, given moves there.
async function foundIn(id) {
  const [dex, encounters, data] = await Promise.all([
    getDexes(),
    encountersOf(id),
    getPokemon(id),
  ]);
  const versions = new Set(
    encounters.flatMap((e) => e.version_details.map((v) => v.version.name)),
  );
  const groups = new Set(
    data.moves.flatMap((m) =>
      m.version_group_details.map((v) => v.version_group.name),
    ),
  );
  return GAMES.filter(
    (g) =>
      dex[g.id].has(id) ||
      g.versions.some(([v]) => versions.has(v)) ||
      (OWN_DATA.has(g.id) && groups.has(g.id)),
  ).map((g) => g.id);
}

// The games a Pokémon isn't in, counting what its evolution family brings (see missingFrom).
export async function getMissingIn(id) {
  const species = await getJson((await getPokemon(id)).species.url);
  const chain = await getJson(species.evolution_chain.url);
  const urls = [];
  (function walk(node) {
    urls.push(node.species.url);
    node.evolves_to.forEach(walk);
  })(chain.chain);
  const family = await Promise.all(
    urls.map(async (url) => {
      const member = idFromUrl(url);
      return {
        id: member,
        gen: genNumber((await getJson(url)).generation.name),
        foundIn: await foundIn(member),
      };
    }),
  );
  return missingFrom(id, family);
}

// Match by name ("char") or dex number ("6", "#006", "15" → 15, 150, 151),
// optionally limited to one type.

export function filterPokemon(pokemon, query, type = "") {
  const q = query.trim().toLowerCase();
  const num = q.replace(/^#?0*/, "");
  return pokemon.filter(
    (p) =>
      (!type || p.types.includes(type)) &&
      (!q ||
        p.name.toLowerCase().includes(q) ||
        (/^\d+$/.test(num) && String(p.id).startsWith(num))),
  );
}
