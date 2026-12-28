import BackLink from "@/components/BackLink";
import GamePicker from "@/components/GamePicker";
import GymGuide from "@/components/GymGuide";
import { getAlbum, getCharts } from "@/lib/pokemon";

export const metadata = {
  title: "Gym guide",
  description:
    "Every gym leader’s team in the game you’re playing, and Pokémon that match up well against each.",
};

export default async function Gyms() {
  const [pokemon, charts] = await Promise.all([getAlbum(), getCharts()]);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <BackLink />
        <GamePicker />
      </div>
      <GymGuide pokemon={pokemon} charts={charts} />
    </>
  );
}
