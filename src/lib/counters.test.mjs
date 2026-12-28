// Run: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { counters, watchOut } from "./counters.js";
import { teamReport } from "./games.js";

// A hand-made slice of a type chart: { attacker: { defender: multiplier } }.
const chart = {
  ground: { flying: 0, grass: 0.5, bug: 0.5, electric: 2 },
  ice: { grass: 2, flying: 2 },
  electric: { grass: 0.5 },
};
const card = (id, types, base, extra = {}) => ({
  id,
  types,
  stats: Array(6).fill(base),
  missingIn: [],
  rarity: "",
  ...extra,
});
const cards = [
  card(1, ["electric"], 50),
  card(2, ["electric"], 50),
  card(9, ["grass"], 90),
  card(3, ["flying"], 20),
  card(4, ["grass"], 80),
  card(5, ["grass", "flying"], 10),
  card(6, ["dragon", "flying"], 100, { rarity: "legendary" }),
  card(11, ["flying"], 15), // same types as 3 with less stats: dropped
  card(7, ["flying"], 100, { missingIn: ["test"] }),
  card(10, ["bug"], 30),
];
const game = { id: "test", gen: 2 };

test("counters for Watch out threats", () => {
  const team = [1, 2, 9];
  const { threats } = teamReport(
    team.map((id) => cards.find((c) => c.id === id).types),
    [],
    chart,
  );
  assert.deepEqual(
    threats.filter(watchOut).map((t) => t.type),
    ["ground"],
  );
  const [ground] = counters(threats, cards, { team, game, chart, limit: 5 });
  // Immune first (more stats first), then the ×½ Bug that adds no Ice weakness over the
  // stronger Grass that does; the legendary last;
  // off-game (7), team (9) and repeated-type (11) Pokémon left out.
  assert.deepEqual(
    ground.picks.map((p) => [p.card.id, p.x]),
    [
      [3, 0],
      [5, 0],
      [10, 0.5],
      [4, 0.5],
      [6, 0],
    ],
  );
  assert.equal(
    counters(threats, cards, { team, game, chart })[0].picks.length,
    4,
  );
});
