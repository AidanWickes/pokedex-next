// Run: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { chartFor, genNumber, matchups, typesFor } from "./games.js";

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
