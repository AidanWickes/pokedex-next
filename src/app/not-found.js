import BackLink from "@/components/BackLink";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md py-10 text-center">
      <div className="album-page rounded-[26px] bg-page px-6 py-10 shadow-[0_24px_40px_-24px_rgb(0_0_0/0.55)]">
        <div aria-hidden="true" className="slot mx-auto flex aspect-[3/4] w-28 items-center justify-center font-display text-5xl text-board/60">
          ?
        </div>
        <h1 className="mt-6 font-display text-4xl">No Pokémon here</h1>
        <p className="mt-3 text-board-deep/80">
          Nothing matches that number or name. Check the address, or browse the full list.
        </p>
      </div>
      <div className="mt-8">
        <BackLink />
      </div>
    </div>
  );
}
