// The games a player can pick, newest first. `id` is PokeAPI's version-group slug;
// `gen` decides which types and type chart apply. `versions` are PokeAPI's version slugs
// with the name a player knows, plus the expansion for DLC areas: [slug, name, dlc?].
export const GAMES = [
  {
    id: "scarlet-violet",
    name: "Scarlet & Violet",
    gen: 9,
    versions: [
      ["scarlet", "Scarlet"],
      ["violet", "Violet"],
    ],
  },
  {
    id: "legends-arceus",
    name: "Legends: Arceus",
    gen: 8,
    versions: [["legends-arceus", "Legends: Arceus"]],
  },
  {
    id: "brilliant-diamond-shining-pearl",
    name: "Brilliant Diamond & Shining Pearl",
    gen: 8,
    versions: [
      ["brilliant-diamond", "Brilliant Diamond"],
      ["shining-pearl", "Shining Pearl"],
    ],
  },
  {
    id: "sword-shield",
    name: "Sword & Shield",
    gen: 8,
    versions: [
      ["sword", "Sword"],
      ["shield", "Shield"],
      ["the-isle-of-armor-sword", "Sword", "The Isle of Armor"],
      ["the-isle-of-armor-shield", "Shield", "The Isle of Armor"],
      ["the-crown-tundra-sword", "Sword", "The Crown Tundra"],
      ["the-crown-tundra-shield", "Shield", "The Crown Tundra"],
    ],
  },
  {
    id: "lets-go-pikachu-lets-go-eevee",
    name: "Let's Go, Pikachu! & Eevee!",
    gen: 7,
    versions: [
      ["lets-go-pikachu", "Let's Go, Pikachu!"],
      ["lets-go-eevee", "Let's Go, Eevee!"],
    ],
  },
  {
    id: "ultra-sun-ultra-moon",
    name: "Ultra Sun & Ultra Moon",
    gen: 7,
    versions: [
      ["ultra-sun", "Ultra Sun"],
      ["ultra-moon", "Ultra Moon"],
    ],
  },
  {
    id: "sun-moon",
    name: "Sun & Moon",
    gen: 7,
    versions: [
      ["sun", "Sun"],
      ["moon", "Moon"],
    ],
  },
  {
    id: "omega-ruby-alpha-sapphire",
    name: "Omega Ruby & Alpha Sapphire",
    gen: 6,
    versions: [
      ["omega-ruby", "Omega Ruby"],
      ["alpha-sapphire", "Alpha Sapphire"],
    ],
  },
  {
    id: "x-y",
    name: "X & Y",
    gen: 6,
    versions: [
      ["x", "X"],
      ["y", "Y"],
    ],
  },
  {
    id: "black-2-white-2",
    name: "Black 2 & White 2",
    gen: 5,
    versions: [
      ["black-2", "Black 2"],
      ["white-2", "White 2"],
    ],
  },
  {
    id: "black-white",
    name: "Black & White",
    gen: 5,
    versions: [
      ["black", "Black"],
      ["white", "White"],
    ],
  },
  {
    id: "heartgold-soulsilver",
    name: "HeartGold & SoulSilver",
    gen: 4,
    versions: [
      ["heartgold", "HeartGold"],
      ["soulsilver", "SoulSilver"],
    ],
  },
  {
    id: "platinum",
    name: "Platinum",
    gen: 4,
    versions: [["platinum", "Platinum"]],
  },
  {
    id: "diamond-pearl",
    name: "Diamond & Pearl",
    gen: 4,
    versions: [
      ["diamond", "Diamond"],
      ["pearl", "Pearl"],
    ],
  },
  {
    id: "firered-leafgreen",
    name: "FireRed & LeafGreen",
    gen: 3,
    versions: [
      ["firered", "FireRed"],
      ["leafgreen", "LeafGreen"],
    ],
  },
  {
    id: "emerald",
    name: "Emerald",
    gen: 3,
    versions: [["emerald", "Emerald"]],
  },
  {
    id: "ruby-sapphire",
    name: "Ruby & Sapphire",
    gen: 3,
    versions: [
      ["ruby", "Ruby"],
      ["sapphire", "Sapphire"],
    ],
  },
  {
    id: "crystal",
    name: "Crystal",
    gen: 2,
    versions: [["crystal", "Crystal"]],
  },
  {
    id: "gold-silver",
    name: "Gold & Silver",
    gen: 2,
    versions: [
      ["gold", "Gold"],
      ["silver", "Silver"],
    ],
  },
  { id: "yellow", name: "Yellow", gen: 1, versions: [["yellow", "Yellow"]] },
  {
    id: "red-blue",
    name: "Red & Blue",
    gen: 1,
    versions: [
      ["red", "Red"],
      ["blue", "Blue"],
    ],
  },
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

// Short names for how an encounter happens; anything unlisted is title-cased from PokeAPI.
const METHODS = {
  walk: "Walking",
  surf: "Surfing",
  "old-rod": "Old Rod",
  "good-rod": "Good Rod",
  "super-rod": "Super Rod",
  "rock-smash": "Rock Smash",
  headbutt: "Headbutt",
  "headbutt-low": "Headbutt",
  "headbutt-normal": "Headbutt",
  "headbutt-high": "Headbutt",
  gift: "Gift",
  "gift-egg": "Gift egg",
  "npc-trade": "In-game trade",
  static: "One-off encounter",
  "only-one": "One-off encounter",
  pokeflute: "Poké Flute",
  "roaming-grass": "Roaming",
  "roaming-water": "Roaming",
  overworld: "Seen in the overworld",
  "overworld-special": "Seen in the overworld (rare)",
  "overworld-water": "Seen on the water",
  sos: "SOS call",
  "max-raid": "Max Raid",
  "dynamax-adventure": "Dynamax Adventure",
};
// Encounters a player gets once (or from a raid den), where a percentage means nothing.
const ONE_OFF = new Set([
  "gift",
  "gift-egg",
  "npc-trade",
  "static",
  "only-one",
  "pokeflute",
  "max-raid",
  "dynamax-adventure",
]);
// Conditions that just mean "the usual case" (or raid-den star ratings), so they shouldn't
// split rows or show as notes.
const USUAL = new Set([
  "swarm-no",
  "radar-off",
  "slot2-none",
  "radio-off",
  "bug-catching-contest-no",
  "backlot-not-mentioned",
  "johto-safari-blocks-inactive",
  "weather-normal",
]);

const titleCase = (slug) =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

// Morning, then day, then night; other notes after, in their own order.
const TIMES = ["morning", "day", "night"];
const timeRank = (note) => {
  const i = TIMES.findIndex((t) => note.toLowerCase().includes(t));
  return i < 0 ? TIMES.length : i;
};
const byTimeOfDay = (a, b) => timeRank(a) - timeRank(b);

// Where and how to catch a Pokémon in one game, from PokeAPI's /pokemon/{id}/encounters.
// `covered` is the set of version slugs PokeAPI has any location data for; `place` and
// `condition` turn slugs into English names. Rows merge a place's encounter slots (levels
// widen, chances add up) and are ordered earliest-levelled first, the order a player meets them.
// Returns { status: "no-data" } | { status: "none" } | { status: "found", rows }.
export function catchRows(encounters, game, { covered, place, condition }) {
  const versions = game.versions.filter(([slug]) => covered.has(slug));
  if (!versions.length) return { status: "no-data" };
  const names = [...new Set(versions.map(([, name]) => name))];
  const rows = new Map();
  for (const { location_area, version_details } of encounters) {
    for (const { version, encounter_details } of version_details) {
      const v = versions.find(([slug]) => slug === version.name);
      if (!v) continue;
      const [, name, dlc] = v;
      for (const d of encounter_details) {
        const notes = d.condition_values
          .map((c) => c.name)
          .filter((c) => !USUAL.has(c) && !c.startsWith("max-den-"))
          .map(condition);
        if (dlc) notes.unshift(dlc);
        const key = [
          location_area.name,
          METHODS[d.method.name] ?? d.method.name,
          ...notes,
        ].join("|");
        const row = rows.get(key) ?? {
          place: place(location_area.name),
          method: METHODS[d.method.name] ?? titleCase(d.method.name),
          oneOff: ONE_OFF.has(d.method.name),
          notes,
          min: Infinity,
          max: 0,
          chance: {},
          in: new Set(),
        };
        row.min = Math.min(row.min, d.min_level);
        row.max = Math.max(row.max, d.max_level);
        row.chance[version.name] = (row.chance[version.name] ?? 0) + d.chance;
        row.in.add(name);
        rows.set(key, row);
      }
    }
  }
  if (!rows.size) return { status: "none" };
  // Rows that differ only in when they happen ("In the morning", "During the day") read as one.
  const merged = new Map();
  for (const r of [...rows.values()].sort(
    (a, b) => a.min - b.min || a.place.localeCompare(b.place),
  )) {
    const row = {
      place: r.place,
      method: r.method,
      levels: r.min === r.max ? `${r.min}` : `${r.min}–${r.max}`,
      chance: r.oneOff
        ? null
        : Math.min(100, Math.max(...Object.values(r.chance))),
      only:
        r.in.size < names.length
          ? names.filter((n) => r.in.has(n)).join(" & ")
          : null,
    };
    const key = JSON.stringify(row);
    const same = merged.get(key);
    if (same)
      same.notes = [...new Set([...same.notes, ...r.notes])].sort(byTimeOfDay);
    else merged.set(key, { ...row, notes: r.notes });
  }
  return { status: "found", rows: [...merged.values()] };
}

// Before Gen 4 a damaging move was physical or special by its type, not by the move.
const PHYSICAL_TYPES = new Set([
  "normal",
  "fighting",
  "flying",
  "poison",
  "ground",
  "rock",
  "bug",
  "ghost",
  "steel",
]);

// A move as it was in a generation. `move.past` holds PokeAPI's past_values as
// { gen, type, power, accuracy, pp }: "before generation `gen`, these fields were…" (null = unchanged).
export function moveIn(move, gen) {
  const later = move.past
    .filter((p) => p.gen > gen)
    .sort((a, b) => a.gen - b.gen);
  const pick = (field) =>
    later.find((p) => p[field] != null)?.[field] ?? move[field];
  const type = pick("type");
  const category =
    move.damageClass === "status"
      ? "status"
      : gen <= 3
        ? PHYSICAL_TYPES.has(type)
          ? "physical"
          : "special"
        : move.damageClass;
  return {
    name: move.name,
    type,
    category,
    power: pick("power"),
    accuracy: pick("accuracy"),
    pp: pick("pp"),
  };
}

const LEARN_METHODS = {
  "level-up": "level",
  machine: "machine",
  egg: "egg",
  tutor: "tutor",
};
const MACHINE_ORDER = ["TM", "HM", "TR"];
const machineRank = (label) => {
  const [, kind, n] = /^(TM|HM|TR)(\d+)/.exec(label ?? "") ?? [, "TR", "999"];
  return MACHINE_ORDER.indexOf(kind) * 1000 + Number(n);
};

// The moves a Pokémon learns in one game, grouped by how: level-up (by level; 0 means on
// evolving), TM/HM/TR (by machine number), egg and tutor (by name). `moves` is PokeAPI's
// pokemon.moves; `info(slug)` gives { name, type, power, accuracy, pp, damageClass, past, machines },
// where machines maps a game id to "TM24". Returns { status: "no-data" } | { status: "found", ...groups }.
export function learnset(moves, game, info) {
  const groups = { level: [], machine: [], egg: [], tutor: [] };
  let any = false;
  for (const { move, version_group_details } of moves) {
    for (const d of version_group_details) {
      if (d.version_group.name !== game.id) continue;
      any = true;
      const group = LEARN_METHODS[d.move_learn_method.name];
      if (!group) continue;
      const m = info(move.name);
      const row = { slug: move.name, ...moveIn(m, game.gen) };
      if (group === "level") row.level = d.level_learned_at;
      if (group === "machine") row.machine = m.machines[game.id] ?? null;
      if (
        !groups[group].some((r) => r.name === row.name && r.level === row.level)
      )
        groups[group].push(row);
    }
  }
  if (!any) return { status: "no-data" };
  groups.level.sort(
    (a, b) => a.level - b.level || a.name.localeCompare(b.name),
  );
  groups.machine.sort(
    (a, b) =>
      machineRank(a.machine) - machineRank(b.machine) ||
      a.name.localeCompare(b.name),
  );
  groups.egg.sort((a, b) => a.name.localeCompare(b.name));
  groups.tutor.sort((a, b) => a.name.localeCompare(b.name));
  return { status: "found", ...groups };
}

export const TEAM_SIZE = 6;
export const MOVE_SLOTS = 4;

// A share link's team: ?team=4,25.thunderbolt.surf,94 is Pokémon ids, each optionally
// followed by up to MOVE_SLOTS move slugs after dots.
const linkItems = (value) =>
  (value ?? "").split(",").map((item) => item.split("."));

// The team from a share link: known Pokémon in the game, each once, up to TEAM_SIZE.
// Anything else is dropped; null when nothing valid is left.
export function parseTeamParam(value, cards, gameId) {
  const ids = [...new Set(linkItems(value).map(([id]) => id))]
    .filter((s) => /^\d+$/.test(s))
    .map(Number)
    .filter((id) =>
      cards.some((c) => c.id === id && !c.missingIn.includes(gameId)),
    )
    .slice(0, TEAM_SIZE);
  return ids.length ? ids : null;
}

// The moves a share link names for each Pokémon: { [id]: [slugs] }, before checking them
// against what it learns (see movesFor).
export function parseTeamMoves(value) {
  return Object.fromEntries(
    linkItems(value).map(([id, ...slugs]) => [
      id,
      slugs.filter((s) => /^[a-z0-9-]+$/.test(s)),
    ]),
  );
}

// The picked moves a member can use in a game, as rows of its moves.json
// ([slug, name, type, damaging]): moves it learns there, each once, up to MOVE_SLOTS.
// null when there's no move data for the game.
export function movesFor(learn, gameId, slugs = []) {
  const groups = learn?.games[gameId];
  if (!groups) return null;
  const rows = groups.flat().map((i) => learn.moves[i]);
  return [...new Set(slugs)]
    .map((s) => rows.find((r) => r[0] === s))
    .filter(Boolean)
    .slice(0, MOVE_SLOTS);
}

// A team's weak spots and reach under one type chart. `defending` is each member's types;
// `attacking` is the types each member attacks with (its moves', or its own).
// threats: every attacking type, with how many members take extra damage from it (weak) and
// how many take less (resist, immunities included), worst first.
// coverage: every defending type, with how many members hit it super-effectively.
export function teamReport(defending, attacking, chart) {
  const types = Object.keys(chart);
  const hit = (attacker, defender) =>
    defender.reduce((m, d) => m * (chart[attacker][d] ?? 1), 1);
  const threats = types
    .map((type) => ({
      type,
      weak: defending.filter((t) => hit(type, t) > 1).length,
      resist: defending.filter((t) => hit(type, t) < 1).length,
    }))
    .sort((a, b) => b.weak - b.resist - (a.weak - a.resist) || b.weak - a.weak);
  const coverage = types.map((type) => ({
    type,
    by: attacking.filter((t) => t.some((a) => (chart[a]?.[type] ?? 1) > 1))
      .length,
  }));
  return { threats, coverage };
}

// PokeAPI's stat order. A card's `stats` are bare numbers in this order, to keep the album
// (every Pokémon's card) small.
export const STAT_NAMES = [
  "hp",
  "attack",
  "defense",
  "special-attack",
  "special-defense",
  "speed",
];

// Base stats as they were in a generation, as [[name, value]] in PokeAPI's order.
// `pokemon.stats` is today's [45, 49, …] in STAT_NAMES order; `pokemon.pastStats` holds PokeAPI's past_stats as
// [{ gen, stats: { defense: 30 } }]: "up to generation `gen`, these stats were…". Gen 1 had
// one Special stat in place of Sp. Atk and Sp. Def, listed after Speed as the games did.
export function statsFor({ stats, pastStats = [] }, gen) {
  const old = pastStats
    .filter((p) => p.gen >= gen)
    .sort((a, b) => a.gen - b.gen);
  const value = (name) =>
    old.find((p) => p.stats[name] != null)?.stats[name] ??
    stats[STAT_NAMES.indexOf(name)];
  const now = STAT_NAMES.map((name) => [name, value(name)]);
  if (gen > 1) return now;
  return [
    ...now.filter(([name]) => !name.startsWith("special-")),
    ["special", value("special") ?? value("special-attack")],
  ];
}

// Games whose PokeAPI data holds only the Pokémon that are in them, so a learnset there means
// the Pokémon is there (Brilliant Diamond & Shining Pearl's Pokédex lists only 151).
export const OWN_DATA = new Set([
  "lets-go-pikachu-lets-go-eevee",
  "sword-shield",
  "brilliant-diamond-shining-pearl",
  "legends-arceus",
  "scarlet-violet",
]);

// The games a Pokémon is missing from. `family` is its evolution family, each member
// { id, gen, foundIn: [game ids it is in on its own] }. Elsewhere, catching one member means
// you can breed or evolve the rest, so the family counts as in the game, apart from members
// newer than the game. The own-data games already list each Pokémon themselves.
// ponytail: ignores incense babies and evolution items a game lacks; add a per-game list if those matter.
export function missingFrom(id, family) {
  const me = family.find((m) => m.id === id);
  return GAMES.filter(
    (g) =>
      !me.foundIn.includes(g.id) &&
      (OWN_DATA.has(g.id) ||
        me.gen > g.gen ||
        !family.some((m) => m.foundIn.includes(g.id))),
  ).map((g) => g.id);
}
