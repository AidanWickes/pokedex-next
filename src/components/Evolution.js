import TradingCard from "@/components/TradingCard";

export default function Evolution({ stages, currentId }) {
  if (stages.length < 2) return null;

  return (
    <section aria-labelledby="evolution" className="border-t border-stone-200 p-6 sm:p-10 md:col-span-2">
      <h2 id="evolution" className="font-display text-xl font-semibold">Evolution</h2>
      <ol className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        {stages.map((stage, i) => (
          <li key={i} className="flex flex-col items-center gap-3 sm:flex-row">
            {i > 0 && (
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="size-5 shrink-0 rotate-90 text-stone-500 sm:rotate-0">
                <path d="M7.5 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            <ul className="flex flex-wrap justify-center gap-4">
              {stage.map((m) => {
                const current = m.id === currentId;
                return (
                  <li key={m.id} className="flex w-36 shrink-0 flex-col gap-1.5 text-center">
                    {/* The current Pokémon's name is taken by the big card above. */}
                    <TradingCard pokemon={m.card} size="xs" href={current ? undefined : `/pokemon/${m.id}`} morph={!current} current={current} />
                    <span className="h-4 text-xs text-stone-600">{m.how}</span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
