// Run: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { searchPokemon, displayName } from "./pokemon.js";

const list = [
  { id: 6, name: "Charizard" },
  { id: 15, name: "Beedrill" },
  { id: 122, name: "Mr. Mime" },
  { id: 150, name: "Mewtwo" },
  { id: 151, name: "Mew" },
];
const ids = (q) => searchPokemon(list, q).map((p) => p.id);

test("search", () => {
  assert.deepEqual(ids(""), [6, 15, 122, 150, 151]);
  assert.deepEqual(ids("  CHAR "), [6]);
  assert.deepEqual(ids("mew"), [150, 151]);
  assert.deepEqual(ids("#006"), [6]);
  assert.deepEqual(ids("15"), [15, 150, 151]);
  assert.deepEqual(ids("mr."), [122]);
  assert.deepEqual(ids("zzz"), []);
});

test("displayName", () => {
  assert.equal(displayName("mr-mime"), "Mr. Mime");
  assert.equal(displayName("pikachu"), "Pikachu");
});
