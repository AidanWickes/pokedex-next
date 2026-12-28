// Reading a generation's type chart ({ [attacker]: { [defender]: multiplier } }, from
// chartFor in games.js) as a grid, and how it differs from today's.

export const EFFECTS = {
  2: "super effective",
  1: "normal damage",
  0.5: "not very effective",
  0: "no effect",
};

export const hit = (chart, attacker, defender) =>
  chart[attacker][defender] ?? 1;

export const capital = (type) => type[0].toUpperCase() + type.slice(1);

// What `chart` does that `today` doesn't: today's types it lacks, and every attacker ×
// defender pair (both in `chart`) whose multiplier has changed since.
export function differences(chart, today) {
  const types = Object.keys(chart);
  return {
    missing: Object.keys(today).filter((t) => !(t in chart)),
    changed: types.flatMap((a) =>
      types
        .map((d) => ({
          attacker: a,
          defender: d,
          x: hit(chart, a, d),
          now: hit(today, a, d),
        }))
        .filter(({ x, now }) => x !== now),
    ),
  };
}

const VERBS = {
  2: "is super effective against",
  1: "does normal damage to",
  0.5: "is not very effective against",
  0: "has no effect on",
};

// "Ghost has no effect on Psychic in this game (super effective today)."
export const sentence = ({ attacker, defender, x, now }) =>
  `${capital(attacker)} ${VERBS[x]} ${capital(defender)} in this game (${EFFECTS[now]} today).`;
