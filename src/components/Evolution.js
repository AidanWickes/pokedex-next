import Image from "next/image";
import Link from "next/link";
import { artwork, dexNumber, displayName } from "@/lib/pokemon";

export default function Evolution({ stages, currentId }) {
  if (stages.length < 2) return null;

  return (
    <section aria-labelledby="evolution" className="border-t border-stone-200 p-6 sm:p-10 md:col-span-2">
      <h2 id="evolution" className="font-display text-xl font-semibold">Evolution</h2>
      <ol className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        {stages.map((stage, i) => (
          <li key={i} className="flex flex-col items-center gap-3 sm:flex-row">
            {i > 0 && (
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="size-5 shrink-0 rotate-90 text-stone-400 sm:rotate-0">
                <path d="M7.5 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            <ul className="flex flex-wrap justify-center gap-2">
              {stage.map((m) => {
                const current = m.id === currentId;
                return (
                  <li key={m.id}>
                    <Link
                      href={`/pokemon/${m.id}`}
                      aria-current={current ? "page" : undefined}
                      className={`flex w-28 flex-col items-center rounded-xl p-2 text-center transition-colors hover:bg-stone-100 ${current ? "bg-stone-100" : ""}`}
                    >
                      <Image src={artwork(m.id)} alt="" width={475} height={475} sizes="96px" className="size-24" />
                      <span className="mt-1 text-sm font-semibold">{displayName(m.slug)}</span>
                      <span className="text-xs tabular-nums text-stone-500">{dexNumber(m.id)}</span>
                      {m.how && <span className="mt-1 text-xs text-stone-600">{m.how}</span>}
                    </Link>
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
