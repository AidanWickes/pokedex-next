// Run: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { GAMES, catchRows, chartFor, genNumber, learnset, matchups, missingFrom, moveIn, movesFor, parseTeamMoves, parseTeamParam, statsFor, teamReport, typesFor } from "./games.js";

const rel = (double = [], half = [], none = []) => ({
  double_damage_to: double.map((name) => ({ name })),
  half_damage_to: half.map((name) => ({ name })),
  no_damage_to: none.map((name) => ({ name })),
});
// A tiny slice of PokeAPI /type data: Ghost couldn't touch Psychic in Gen 1, Fairy arrived in Gen 6.
const types = [
  { name: "ghost", generation: { name: "generation-i" }, damage_relations: rel(["ghost", "psychic"], [], ["normal"]),
    past_damage_relations: [{ generation: { name: "generation-i" }, damage_relations: rel(["ghost"], [], ["normal", "psychic"]) }] },
  { name: "fairy", generation: { name: "generation-vi" }, damage_relations: rel(["dragon"]), past_damage_relations: [] },
  { name: "dragon", generation: { name: "generation-i" }, damage_relations: rel(["dragon"], [], ["fairy"]), past_damage_relations: [] },
];

test("generation names", () => {
  assert.deepEqual(["generation-i", "generation-iv", "generation-viii", "generation-ix"].map(genNumber), [1, 4, 8, 9]);
});

test("types follow the generation", () => {
  const clefairy = { types: ["fairy"], pastTypes: [{ gen: 5, types: ["normal"] }] };
  assert.deepEqual(typesFor(clefairy, 1), ["normal"]);
  assert.deepEqual(typesFor(clefairy, 5), ["normal"]);
  assert.deepEqual(typesFor(clefairy, 6), ["fairy"]);
  assert.deepEqual(typesFor({ types: ["fire"] }, 1), ["fire"]);
});

test("type chart and matchups follow the generation", () => {
  const gen1 = chartFor(types, 1);
  assert.equal(gen1.fairy, undefined);
  assert.deepEqual(matchups(["psychic"], gen1).immune, [{ type: "ghost", x: 0 }]);
  assert.deepEqual(matchups(["psychic"], chartFor(types, 9)).weak, [{ type: "ghost", x: 2 }]);
  // Dragon/Ghost: 2 × 2 from Dragon would be ×4; Ghost hits Ghost ×2 too.
  assert.deepEqual(matchups(["dragon", "ghost"], gen1).weak, [{ type: "ghost", x: 2 }, { type: "dragon", x: 2 }]);
  assert.deepEqual(matchups(["fairy"], chartFor(types, 9)).immune, [{ type: "dragon", x: 0 }]);
});

test("where to catch it, per game", () => {
  const slot = (method, min, max, chance, conditions = []) => ({
    method: { name: method }, min_level: min, max_level: max, chance,
    condition_values: conditions.map((name) => ({ name })),
  });
  // Pikachu, trimmed: Viridian Forest in Red only, Pallet Town gift in Yellow.
  const encounters = [
    { location_area: { name: "viridian-forest-area" }, version_details: [
      { version: { name: "red" }, encounter_details: [slot("walk", 3, 3, 4), slot("walk", 5, 5, 1, ["swarm-no"])] },
    ] },
    { location_area: { name: "pallet-town-area" }, version_details: [
      { version: { name: "yellow" }, encounter_details: [slot("gift", 5, 5, 100)] },
    ] },
  ];
  const names = { covered: new Set(["red", "blue", "yellow"]), place: (s) => s, condition: (s) => s };
  const game = (id) => GAMES.find((g) => g.id === id);

  assert.deepEqual(catchRows(encounters, game("red-blue"), names), {
    status: "found",
    rows: [{ place: "viridian-forest-area", method: "Walking", levels: "3–5", chance: 5, only: "Red", notes: [] }],
  });
  assert.deepEqual(catchRows(encounters, game("yellow"), names).rows, [
    { place: "pallet-town-area", method: "Gift", levels: "5", chance: null, only: null, notes: [] },
  ]);
  assert.deepEqual(catchRows(encounters, game("crystal"), names), { status: "no-data" });
  assert.deepEqual(catchRows([], game("red-blue"), names), { status: "none" });
});

test("moves as they were in each game", () => {
  const bite = { name: "Bite", type: "dark", power: 60, accuracy: 100, pp: 25, damageClass: "physical", past: [{ gen: 2, type: "normal", power: null, accuracy: null, pp: null }] };
  const thunderbolt = { name: "Thunderbolt", type: "electric", power: 90, accuracy: 100, pp: 15, damageClass: "special", past: [{ gen: 6, type: null, power: 95, accuracy: null, pp: null }], machines: { "red-blue": "TM24" } };
  assert.deepEqual(moveIn(bite, 1), { name: "Bite", type: "normal", category: "physical", power: 60, accuracy: 100, pp: 25 });
  // Gen 3: Dark moves were special, whatever the move.
  assert.equal(moveIn(bite, 3).category, "special");
  assert.equal(moveIn(bite, 4).category, "physical");
  assert.equal(moveIn(thunderbolt, 5).power, 95);
  assert.equal(moveIn(thunderbolt, 6).power, 90);

  const moves = [
    { move: { name: "thunderbolt" }, version_group_details: [
      { version_group: { name: "red-blue" }, move_learn_method: { name: "machine" }, level_learned_at: 0 },
      { version_group: { name: "yellow" }, move_learn_method: { name: "level-up" }, level_learned_at: 26 },
    ] },
    { move: { name: "bite" }, version_group_details: [{ version_group: { name: "red-blue" }, move_learn_method: { name: "stadium-surfing-pikachu" }, level_learned_at: 0 }] },
  ];
  const info = (slug) => ({ thunderbolt, bite })[slug];
  const game = (id) => GAMES.find((g) => g.id === id);
  const rb = learnset(moves, game("red-blue"), info);
  assert.deepEqual(rb.machine, [{ slug: "thunderbolt", name: "Thunderbolt", type: "electric", category: "special", power: 95, accuracy: 100, pp: 15, machine: "TM24" }]);
  assert.deepEqual([rb.level, rb.egg, rb.tutor], [[], [], []]);
  assert.equal(learnset(moves, game("yellow"), info).level[0].level, 26);
  assert.deepEqual(learnset(moves, game("scarlet-violet"), info), { status: "no-data" });
});

test("team weak spots and coverage", () => {
  const chart = {
    fire: { grass: 2, fire: 0.5, water: 0.5 },
    water: { fire: 2, water: 0.5, grass: 0.5 },
    grass: { water: 2, grass: 0.5, fire: 0.5 },
  };
  const team = [["fire"], ["water"]];
  const { threats, coverage } = teamReport(team, team, chart);
  assert.deepEqual(threats, [
    { type: "water", weak: 1, resist: 1 },
    { type: "grass", weak: 1, resist: 1 },
    { type: "fire", weak: 0, resist: 2 },
  ]);
  assert.deepEqual(coverage, [
    { type: "fire", by: 1 },
    { type: "water", by: 0 },
    { type: "grass", by: 1 },
  ]);
  assert.deepEqual(teamReport([], [], chart).coverage.map((c) => c.by), [0, 0, 0]);
  // Moves: the fire member attacks with water and grass instead; defence is unchanged.
  const moved = teamReport(team, [["water", "grass"], ["water"]], chart);
  assert.deepEqual(moved.threats, threats);
  assert.deepEqual(moved.coverage.map((c) => c.by), [2, 1, 0]);
});

test("base stats as they were in each game", () => {
  const pikachu = {
    stats: [35, 55, 40, 50, 50, 90],
    pastStats: [
      { gen: 5, stats: { defense: 30, "special-defense": 40 } },
      { gen: 1, stats: { special: 50 } },
    ],
  };
  assert.deepEqual(statsFor(pikachu, 1), [["hp", 35], ["attack", 55], ["defense", 30], ["speed", 90], ["special", 50]]);
  assert.deepEqual(statsFor(pikachu, 5).map(([, v]) => v), [35, 55, 30, 50, 40, 90]);
  assert.deepEqual(statsFor(pikachu, 6).map(([, v]) => v), [35, 55, 40, 50, 50, 90]);
  // No past stats: today's, and a Special from Sp. Atk if a Gen 1 game ever asks.
  assert.deepEqual(statsFor({ stats: pikachu.stats }, 1).at(-1), ["special", 50]);
});

test("a shared team link keeps only valid Pokémon for the game", () => {
  const cards = [1, 4, 7, 25, 94, 150, 151].map((id) => ({ id, missingIn: id === 151 ? ["red-blue"] : [] }));
  // Junk, unknown (9999), not in the game (151) and repeats are dropped, then capped at six.
  assert.deepEqual(parseTeamParam("4,x,25,4,9999,151,94,-1,1e5", cards, "red-blue"), [4, 25, 94]);
  assert.deepEqual(parseTeamParam("1,4,7,25,94,150,151", cards, "yellow"), [1, 4, 7, 25, 94, 150]);
  assert.equal(parseTeamParam("151,abc", cards, "red-blue"), null);
  assert.equal(parseTeamParam(null, cards, "red-blue"), null);
  // Moves ride along after dots; old links without them still parse.
  assert.deepEqual(parseTeamParam("25.thunderbolt.surf,4", cards, "red-blue"), [25, 4]);
  assert.deepEqual(parseTeamMoves("25.thunderbolt.BAD!.surf,4"), { 25: ["thunderbolt", "surf"], 4: [] });
});

test("picked moves keep only what the Pokémon learns in the game", () => {
  const learn = {
    moves: [["thunderbolt", "Thunderbolt", "electric", 1], ["growl", "Growl", "normal", 0], ["surf", "Surf", "water", 1], ["slam", "Slam", "normal", 1], ["thunder", "Thunder", "electric", 1]],
    games: { "red-blue": [[1, 3], [0, 4], [], []], yellow: [[1], [], [], []] },
  };
  // Surf isn't learned in Red & Blue, junk is dropped, repeats count once, capped at four.
  assert.deepEqual(movesFor(learn, "red-blue", ["surf", "thunderbolt", "nope", "thunderbolt", "growl", "slam", "thunder"]).map((m) => m[0]), ["thunderbolt", "growl", "slam", "thunder"]);
  assert.deepEqual(movesFor(learn, "yellow", ["thunderbolt"]), []);
  assert.equal(movesFor(learn, "x-y", ["thunderbolt"]), null);
});

test("a family counts as in a game when any member is, apart from newer members", () => {
  // Golbat is found in FireRed & LeafGreen; Crobat (Gen 2) comes from evolving it there, but
  // not in Red & Blue (Gen 1). Let's Go lists its own Pokémon, so the family rule is off there.
  const family = [
    { id: 41, gen: 1, foundIn: ["red-blue", "firered-leafgreen", "lets-go-pikachu-lets-go-eevee"] },
    { id: 42, gen: 1, foundIn: ["red-blue", "firered-leafgreen", "lets-go-pikachu-lets-go-eevee"] },
    { id: 169, gen: 2, foundIn: [] },
  ];
  const crobat = missingFrom(169, family);
  assert.ok(!crobat.includes("firered-leafgreen"));
  assert.ok(crobat.includes("red-blue"));
  assert.ok(crobat.includes("lets-go-pikachu-lets-go-eevee"));
  assert.ok(!missingFrom(41, family).includes("red-blue"));
});
