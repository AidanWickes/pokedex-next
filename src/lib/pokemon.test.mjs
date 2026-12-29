// Run: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { displayName, evolutionStages, filterPokemon, getPokemon } from "./pokemon.js";

const list = [
  { id: 6, name: "Charizard", types: ["fire", "flying"] },
  { id: 15, name: "Beedrill", types: ["bug", "poison"] },
  { id: 122, name: "Mr. Mime", types: ["psychic", "fairy"] },
  { id: 150, name: "Mewtwo", types: ["psychic"] },
  { id: 151, name: "Mew", types: ["psychic"] },
];
const ids = (q, type) => filterPokemon(list, q, type).map((p) => p.id);

test("search by name or number", () => {
  assert.deepEqual(ids(""), [6, 15, 122, 150, 151]);
  assert.deepEqual(ids("  CHAR "), [6]);
  assert.deepEqual(ids("mew"), [150, 151]);
  assert.deepEqual(ids("#006"), [6]);
  assert.deepEqual(ids("15"), [15, 150, 151]);
  assert.deepEqual(ids("mr."), [122]);
  assert.deepEqual(ids("zzz"), []);
});

test("filter by type, alone and with search", () => {
  assert.deepEqual(ids("", "psychic"), [122, 150, 151]);
  assert.deepEqual(ids("mew", "psychic"), [150, 151]);
  assert.deepEqual(ids("char", "psychic"), []);
});

test("evolution stages and methods", () => {
  const node = (name, id, details, evolves_to = []) => ({
    species: { name, url: `https://pokeapi.co/api/v2/pokemon-species/${id}/` },
    evolution_details: details,
    evolves_to,
  });
  const chain = node("eevee", 133, [], [
    node("vaporeon", 134, [{ item: { name: "water-stone" }, trigger: { name: "use-item" } }]),
    node("espeon", 196, [{ min_happiness: 160, trigger: { name: "level-up" } }]),
  ]);
  assert.deepEqual(evolutionStages(chain), [
    [{ id: 133, slug: "eevee", how: "" }],
    [
      { id: 134, slug: "vaporeon", how: "Use a Water Stone" },
      { id: 196, slug: "espeon", how: "Level up with high friendship" },
    ],
  ]);
  const linear = node("abra", 63, [], [
    node("kadabra", 64, [{ min_level: 16, trigger: { name: "level-up" } }], [
      node("alakazam", 65, [{ trigger: { name: "trade" } }]),
    ]),
  ]);
  assert.deepEqual(evolutionStages(linear).map((s) => s[0].how), ["", "Level 16", "Trade"]);
});

test("displayName", () => {
  assert.equal(displayName("mr-mime"), "Mr. Mime");
  assert.equal(displayName("pikachu"), "Pikachu");
});

test("PokeAPI calls retry timeouts and 5xx, but not 404s", async (t) => {
  const answers = [];
  t.mock.method(globalThis, "fetch", async () => {
    const next = answers.shift();
    if (next instanceof Error) throw next;
    return new Response(JSON.stringify({ id: 6 }), { status: next });
  });

  answers.push(new Error("connect timeout"), 503, 200);
  assert.deepEqual(await getPokemon(6), { id: 6 });

  answers.push(404);
  assert.equal(await getPokemon(6), null);
  assert.equal(answers.length, 0);

  answers.push(500, 500, 500);
  await assert.rejects(getPokemon(6), /PokeAPI 500/);
});
