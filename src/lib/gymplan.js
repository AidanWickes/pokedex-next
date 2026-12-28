// What to bring to a gym, by type alone. `foes` is each of the leader's Pokémon's types in the
// player's game; their own types stand in for the moves they attack with (the site has no
// trainer move data), and a Pokémon's own types stand in for its moves the other way.
import { TEAM_SIZE } from "./games.js";

const hit = (chart, attacker, defending) =>
  defending.reduce((m, d) => m * (chart[attacker]?.[d] ?? 1), 1);

// How a Pokémon of `types` fares against a leader's team: which foes (by index) it hits
// super-effectively, the leader's types it resists or is immune to and those it's weak to,
// and a score: +1 per foe it hits hard, +1 per foe that can't hit it hard or neutrally
// (all its types resisted), -2 per foe with a type it's weak to.
export function matchup(types, foes, chart) {
  const attacks = [...new Set(foes.flat())];
  const worst = (foe) => Math.max(...foe.map((t) => hit(chart, t, types)));
  const hits = foes.flatMap((foe, i) =>
    types.some((t) => hit(chart, t, foe) > 1) ? [i] : [],
  );
  return {
    hits,
    resists: attacks.filter((t) => hit(chart, t, types) < 1),
    weakTo: attacks.filter((t) => hit(chart, t, types) > 1),
    score:
      hits.length +
      foes.filter((f) => worst(f) < 1).length -
      2 * foes.filter((f) => worst(f) > 1).length,
  };
}

// Candidates ({ id, types, bst }) that hold up against the leader, best first: by score,
// then base stat total.
export const rank = (foes, candidates, chart) =>
  candidates
    .map((c) => ({ ...c, ...matchup(c.types, foes, chart) }))
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score || b.bst - a.bst || a.id - b.id);

// A setup from the ranked list, greedily: each pick hits the most foes no pick hits yet (then
// any foe, then brings a type the setup doesn't have), and never shares a weakness to the
// leader's types with an earlier pick; ties go to the higher ranked. Stops once every foe
// anyone can hit is covered and there are `min` picks, or at TEAM_SIZE.
export function setup(foes, ranked, min = 3) {
  const reachable = new Set(ranked.flatMap((c) => c.hits));
  const covered = new Set();
  const picks = [];
  while (
    picks.length < TEAM_SIZE &&
    (covered.size < reachable.size || picks.length < min)
  ) {
    // Most new foes hit, then hits any at all, then a type the setup doesn't have yet.
    const key = (c) => [
      c.hits.filter((i) => !covered.has(i)).length,
      c.hits.length > 0,
      !picks.some((p) => p.types.some((t) => c.types.includes(t))),
    ];
    const better = (a, b) => {
      const [x, y] = [key(a), key(b)];
      const i = x.findIndex((v, k) => v !== y[k]);
      return i >= 0 && x[i] > y[i];
    };
    const next = ranked
      .filter(
        (c) =>
          !picks.includes(c) &&
          !picks.some((p) => p.weakTo.some((t) => c.weakTo.includes(t))),
      )
      .reduce((best, c) => (!best || better(c, best) ? c : best), null);
    if (!next) break;
    picks.push(next);
    next.hits.forEach((i) => covered.add(i));
  }
  return picks;
}

// A team member against a leader, in four tiers:
// - "good": weak to none of the leader's types and hits at least one of their Pokémon hard;
// - "careful": weak to exactly one of their types, but hits most (over half) of their team hard;
// - "risky": any other weakness to their types;
// - "neutral": no weakness and nothing hit hard.
// Four tiers, not three: a Water type against Brock (×4 on Geodude and Onix, ×2 from Rock) is
// the classic answer, so "Risky" would be wrong advice, but "Good match" would hide that Rock
// still hits it hard. "Good, but careful" says both, and the reason line names the weakness.
export function verdict(types, foes, chart) {
  const m = matchup(types, foes, chart);
  const most = m.hits.length * 2 > foes.length;
  return {
    ...m,
    verdict: !m.weakTo.length
      ? m.hits.length
        ? "good"
        : "neutral"
      : m.weakTo.length === 1 && most
        ? "careful"
        : "risky",
  };
}
