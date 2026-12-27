import BackLink from "@/components/BackLink";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <h1 className="font-display text-4xl font-semibold tracking-tight">No Pokémon here</h1>
      <p className="mt-3 text-orange-950/80">
        Nothing matches that number or name. Check the address, or browse the full list.
      </p>
      <div className="mt-8">
        <BackLink />
      </div>
    </div>
  );
}
