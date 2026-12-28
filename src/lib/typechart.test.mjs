// Run: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { differences, sentence } from "./typechart.js";

test("differences from today's chart", () => {
  const gen1 = {
    ghost: { normal: 0, psychic: 0 },
    psychic: {},
    normal: { ghost: 0 },
  };
  const today = { ...gen1, ghost: { normal: 0, psychic: 2 }, fairy: {} };
  const { missing, changed } = differences(gen1, today);
  assert.deepEqual(missing, ["fairy"]);
  assert.deepEqual(changed, [
    { attacker: "ghost", defender: "psychic", x: 0, now: 2 },
  ]);
  assert.equal(
    sentence(changed[0]),
    "Ghost has no effect on Psychic in this game (super effective today).",
  );
  assert.deepEqual(differences(today, today), { missing: [], changed: [] });
});
