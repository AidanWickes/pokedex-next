const bar = "rounded bg-stone-200 motion-safe:animate-pulse";

export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading Pokémon">
      <div className="h-5 w-28 rounded bg-white/40 motion-safe:animate-pulse" />
      <div className="mt-6 grid overflow-hidden rounded-2xl bg-white shadow-xl shadow-rose-900/15 md:grid-cols-2">
        <div className="flex items-center justify-center bg-stone-100 p-8 sm:p-12">
          <div className="aspect-square w-full max-w-sm rounded-full bg-stone-200/70 motion-safe:animate-pulse" />
        </div>
        <div className="p-6 sm:p-10">
          <div className={`h-10 w-2/3 ${bar}`} />
          <div className="mt-4 flex gap-2">
            <div className="h-7 w-16 rounded-full bg-stone-200 motion-safe:animate-pulse" />
            <div className="h-7 w-16 rounded-full bg-stone-200 motion-safe:animate-pulse" />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className={`h-14 ${bar}`} />
            <div className={`h-14 ${bar}`} />
          </div>
          <div className={`mt-10 h-6 w-28 ${bar}`} />
          <div className="mt-3 space-y-4">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className={`h-3 ${bar}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
