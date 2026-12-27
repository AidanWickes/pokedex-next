import Link from "next/link";

export default function BackLink() {
  return (
    <Link
      href="/"
      className="-my-3 inline-flex items-center gap-1 rounded py-3 text-sm font-medium text-ember-ink/80 transition-colors hover:text-stone-900"
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
        <path d="M12.5 15 7.5 10l5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      All Pokémon
    </Link>
  );
}
