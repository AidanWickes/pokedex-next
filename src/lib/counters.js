import { statsFor, typesFor } from "./games.js";

// A threat from teamReport the team should plan for: two or more weak, more weak than resist.
export const watchOut = ({ weak, resist }) => weak >= 2 && weak > resist;

// For each Watch out threat, up to `limit` Pokémon in the game, not on the team, that take
// less than ×1 from it: immune, then ×¼, then ×½; then those adding the fewest weaknesses
// where the team is already weak (more weak than resist), then the highest base stat total.
// Legendary and mythical Pokémon come after the rest, as most can only be caught late or once.
// One Pokémon per type combination, so the picks are different answers (not Sandshrew and
// Sandslash).
export function counters(threats, cards, { team, game, chart, limit = 4 }) {
  const hit = (attacker, types) =>
    types.reduce((m, d) => m * (chart[attacker]?.[d] ?? 1), 1);
  const same = (a, b) => a.types.join() === b.types.join();
  const weakTo = threats.filter((t) => t.weak > t.resist).map((t) => t.type);
  const pool = cards
    .filter((c) => !c.missingIn.includes(game.id) && !team.includes(c.id))
    .map((card) => {
      const types = typesFor(card, game.gen);
      return {
        card,
        types,
        adds: weakTo.filter((t) => hit(t, types) > 1).length,
        total: statsFor(card, game.gen).reduce((sum, [, v]) => sum + v, 0),
      };
    });
  return threats.filter(watchOut).map(({ type }) => ({
    type,
    picks: pool
      .map((p) => ({ ...p, x: hit(type, p.types) }))
      .filter((p) => p.x < 1)
      .sort(
        (a, b) =>
          !!a.card.rarity - !!b.card.rarity ||
          a.x - b.x ||
          a.adds - b.adds ||
          b.total - a.total,
      )
      .filter((p, i, all) => all.findIndex((q) => same(q, p)) === i)
      .slice(0, limit),
  }));
}
