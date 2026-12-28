import BackLink from "@/components/BackLink";
import GamePicker from "@/components/GamePicker";
import TeamBuilder from "@/components/TeamBuilder";
import { getAlbum, getCharts } from "@/lib/pokemon";

export const metadata = {
  title: "Your team",
  description:
    "Build a team for the game you’re playing and see its weak spots and coverage.",
};

export default async function Team() {
  const [pokemon, charts] = await Promise.all([getAlbum(), getCharts()]);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <BackLink />
        <GamePicker />
      </div>
      <TeamBuilder pokemon={pokemon} charts={charts} />
    </>
  );
}
