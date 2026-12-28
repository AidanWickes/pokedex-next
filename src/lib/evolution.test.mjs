import assert from "node:assert/strict";
import { test } from "node:test";
import { methodByGame, methodIn, pickMethod } from "./evolution.js";

const ref = (name) => ({ name });
const entry = (group, fields) => ({
  version_group: ref(group),
  trigger: ref("level-up"),
  ...fields,
});
const lookup = {
  names: {
    "item/thunder-stone": "Thunder Stone",
    "item/metal-coat": "Metal Coat",
    "location/mt-coronet": "Mt. Coronet",
    "location/chargestone-cave": "Chargestone Cave",
  },
  regionOf: { "mt-coronet": "sinnoh", "chargestone-cave": "unova" },
  regions: {
    "diamond-pearl": ["sinnoh"],
    platinum: ["sinnoh"],
    "black-2-white-2": ["unova"],
    "heartgold-soulsilver": ["kanto", "johto"],
    "brilliant-diamond-shining-pearl": ["sinnoh"],
    "scarlet-violet": ["paldea"],
  },
};

test("Magnezone: a place in older games, a stone in newer ones", () => {
  const magnezone = [
    entry("diamond-pearl", { location: ref("mt-coronet") }),
    entry("black-white", { location: ref("chargestone-cave") }),
    entry("sword-shield", {
      is_default: true,
      trigger: ref("use-item"),
      item: ref("thunder-stone"),
    }),
    entry("brilliant-diamond-shining-pearl", {
      trigger: ref("use-item"),
      item: ref("thunder-stone"),
    }),
    entry("brilliant-diamond-shining-pearl", { location: ref("mt-coronet") }),
  ];
  const how = (game) => methodIn(magnezone, game, lookup);
  assert.equal(how("diamond-pearl"), "Level up at Mt. Coronet");
  assert.equal(how("platinum"), "Level up at Mt. Coronet");
  assert.equal(how("black-2-white-2"), "Level up at Chargestone Cave");
  assert.equal(
    how("brilliant-diamond-shining-pearl"),
    "Use a Thunder Stone or Level up at Mt. Coronet",
  );
  assert.equal(how("scarlet-violet"), "Use a Thunder Stone");
  // Before it could evolve: the method without a game filter.
  assert.equal(how("heartgold-soulsilver"), "Use a Thunder Stone");
});

test("Espeon: friendship during the day, the same in every game", () => {
  const espeon = [
    entry("gold-silver", {
      is_default: true,
      min_happiness: 160,
      time_of_day: "day",
    }),
  ];
  assert.equal(
    methodByGame(espeon, lookup),
    "Level up with high friendship during the day",
  );
});

test("Steelix: trade holding an item, but Legends: Arceus uses it", () => {
  const steelix = [
    entry("gold-silver", {
      is_default: true,
      trigger: ref("trade"),
      held_item: ref("metal-coat"),
    }),
    entry("legends-arceus", {
      trigger: ref("use-item"),
      item: ref("metal-coat"),
    }),
  ];
  const how = methodByGame(steelix, lookup);
  assert.equal(pickMethod(how, "gold-silver"), "Trade holding a Metal Coat");
  assert.equal(pickMethod(how, "scarlet-violet"), "Trade holding a Metal Coat");
  assert.equal(pickMethod(how, "legends-arceus"), "Use a Metal Coat");
});

test("stats, gender and regional forms", () => {
  assert.equal(
    methodIn(
      [entry("gold-silver", { min_level: 20, relative_physical_stats: 1 })],
      "crystal",
    ),
    "Level 20, if Attack is higher than Defense",
  );
  // Both genders evolve (into different forms): gender isn't a condition.
  const meowstic = [1, 2].map((gender) =>
    entry("x-y", { is_default: true, min_level: 25, gender }),
  );
  assert.equal(methodIn(meowstic, "x-y"), "Level 25");
  // Alolan Sandshrew's Ice Stone is about another form.
  const sandslash = [
    entry("red-blue", { is_default: true, min_level: 22 }),
    entry("sun-moon", {
      is_default: true,
      trigger: ref("use-item"),
      item: ref("ice-stone"),
      required_pokemon_form: ref("sandshrew-alola"),
    }),
  ];
  assert.equal(methodIn(sandslash, "sun-moon"), "Level 22");
});
