import BackLink from "@/components/BackLink";
import GamePicker from "@/components/GamePicker";
import TypeChart from "@/components/TypeChart";
import { getCharts } from "@/lib/pokemon";

export const metadata = {
  title: "Type chart",
  description:
    "Every attacking type against every defending type, by the chart of the game you’re playing.",
};

export default async function Types() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <BackLink />
        <GamePicker />
      </div>
      <TypeChart charts={await getCharts()} />
    </>
  );
}
