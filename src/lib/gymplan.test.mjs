// Run: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { matchup, rank, setup, verdict } from "./gymplan.js";
import { GAMES, TEAM_SIZE } from "./games.js";
import { GYMS, NO_GYMS } from "./gyms.js";

// A slice of the Gen 1 chart: { attacker: { defender: multiplier } }.
const chart = {
  rock: { fire: 2, fighting: 0.5, ground: 0.5 },
  ground: { fire: 2, electric: 2, rock: 2, grass: 0.5 },
  electric: { water: 2, ground: 0, grass: 0.5 },
  water: { fire: 2, rock: 2, ground: 2, water: 0.5, grass: 0.5 },
  grass: { water: 2, rock: 2, ground: 2, fire: 0.5, grass: 0.5 },
  fire: { grass: 2, rock: 0.5, fire: 0.5, water: 0.5 },
  fighting: { rock: 2, normal: 2 },
  normal: { rock: 0.5 },
};
const brock = [
  ["rock", "ground"],
  ["rock", "ground"],
];
const mon = (id, types, bst) => ({ id, types, bst });
const candidates = [
  mon(7, ["water"], 314),
  mon(43, ["grass"], 320),
  mon(4, ["fire"], 309),
  mon(25, ["electric"], 320),
  mon(66, ["fighting"], 305),
  mon(19, ["normal"], 253),
  mon(9, ["water"], 530),
];

test("a matchup counts foes hit hard, resistances and weaknesses", () => {
  assert.deepEqual(matchup(["grass"], brock, chart), {
    hits: [0, 1],
    resists: ["ground"],
    weakTo: [],
    score: 2,
  });
  assert.deepEqual(matchup(["fire"], brock, chart).weakTo, ["rock", "ground"]);
  assert.equal(matchup(["fire"], brock, chart).score, -4);
});

test("ranking drops poor matches and breaks ties by base stat total", () => {
  assert.deepEqual(
    rank(brock, candidates, chart).map((c) => c.id),
    [9, 43, 7, 66],
  );
});

test("a setup covers the leader, mixing types once it does", () => {
  assert.deepEqual(
    setup(brock, rank(brock, candidates, chart)).map((c) => c.id),
    [9, 43, 66],
  );
});

test("a setup never stacks the same weakness", () => {
  const ranked = [
    { id: 1, types: ["a"], hits: [0], weakTo: ["x"] },
    { id: 2, types: ["b"], hits: [1], weakTo: ["x"] },
    { id: 3, types: ["c"], hits: [1], weakTo: [] },
  ];
  assert.deepEqual(
    setup([["p"], ["q"]], ranked).map((c) => c.id),
    [1, 3],
  );
});

test("your team's verdicts", () => {
  assert.equal(verdict(["electric"], brock, chart).verdict, "risky");
  assert.equal(verdict(["water"], brock, chart).verdict, "good");
  assert.equal(verdict(["normal"], brock, chart).verdict, "neutral");
});

test("hitting most of the leader's team hard outweighs one weakness", () => {
  // Red & Blue, against Brock: Charmander, Pikachu, Gengar, Lapras, Gyarados.
  const gen1 = {
    ...chart,
    rock: { ...chart.rock, ice: 2, flying: 2 },
    ground: { ...chart.ground, poison: 2, flying: 0 },
    poison: { ground: 0.5, rock: 0.5 },
    ice: { ground: 2, water: 0.5, ice: 0.5 },
  };
  const v = (types) => verdict(types, brock, gen1);
  assert.equal(v(["fire"]).verdict, "risky");
  assert.equal(v(["electric"]).verdict, "risky");
  assert.equal(v(["ghost", "poison"]).verdict, "risky");
  for (const types of [
    ["water", "ice"],
    ["water", "flying"],
  ]) {
    assert.deepEqual(v(types).weakTo, ["rock"]);
    assert.deepEqual(v(types).hits, [0, 1]);
    assert.equal(v(types).verdict, "careful");
  }
});

test("a careful verdict in another game: Umbreon against Allister in Shield", () => {
  // Galarian Yamask, Mimikyu, Cursola, Gengar.
  const gen8 = {
    dark: { ghost: 2, psychic: 2, fairy: 0.5, dark: 0.5, fighting: 0.5 },
    ghost: { ghost: 2, psychic: 2, dark: 0.5, normal: 0 },
    fairy: { dark: 2, dragon: 2, fighting: 2, poison: 0.5 },
    poison: { fairy: 2, grass: 2, poison: 0.5, ground: 0.5, ghost: 0.5 },
    ground: { poison: 2, electric: 2 },
  };
  const allister = [
    ["ghost", "ground"],
    ["ghost", "fairy"],
    ["ghost"],
    ["ghost", "poison"],
  ];
  const umbreon = verdict(["dark"], allister, gen8);
  assert.deepEqual(umbreon.hits, [0, 2, 3]);
  assert.deepEqual(umbreon.weakTo, ["fairy"]);
  assert.equal(umbreon.verdict, "careful");
  // Gengar hits all four but is weak to Ghost and Ground: still risky.
  assert.equal(verdict(["ghost", "poison"], allister, gen8).verdict, "risky");
});

test("gym data is well formed", () => {
  const ids = new Set(GAMES.map((g) => g.id));
  for (const [id, { gyms }] of Object.entries(GYMS)) {
    assert.ok(ids.has(id) && !NO_GYMS[id], id);
    for (const gym of gyms.flat()) {
      assert.ok(gym.leader && gym.city, `${id} ${gym.leader}`);
      assert.ok(gym.team.length >= 1 && gym.team.length <= TEAM_SIZE);
      for (const [dex, level] of gym.team)
        assert.ok(dex >= 1 && dex <= 1025 && level >= 1 && level <= 100);
    }
  }
  assert.deepEqual(GYMS["red-blue"].gyms[0].team, [
    [74, 12],
    [95, 14],
  ]);
});
