import { getAllPokemon, getMoves, getPokemon } from "@/lib/pokemon";

// What the team builder's move picker needs for one species, prerendered for every one:
// { moves: [[slug, name, type, damaging]], games: { [gameId]: [level, machine, egg, tutor] } },
// each group a list of indices into `moves`, each move in its first group only. Games with
// no move data are left out.
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const all = await getAllPokemon();
  return all.map(({ id }) => ({ id: String(id) }));
}

export async function GET(request, { params }) {
  const { moves, byGame } = await getMoves(await getPokemon((await params).id));
  const rows = [];
  const index = new Map();
  const rowOf = (i) => {
    const { slug, name, type, category, power } = moves[i];
    const row = [
      slug,
      name,
      type,
      power != null && category !== "status" ? 1 : 0,
    ];
    const key = row.join();
    if (!index.has(key)) index.set(key, rows.push(row) - 1);
    return index.get(key);
  };
  const games = {};
  for (const [id, set] of Object.entries(byGame)) {
    if (set.status !== "found") continue;
    const seen = new Set();
    games[id] = ["level", "machine", "egg", "tutor"].map((group) =>
      set[group]
        .map(([i]) => rowOf(i))
        .filter((r) => !seen.has(r) && seen.add(r)),
    );
  }
  return Response.json({ moves: rows, games });
}
