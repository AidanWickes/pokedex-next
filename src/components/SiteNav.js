"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BackLink from "@/components/BackLink";

const LINKS = [
  ["/team", "Your team"],
  ["/types", "Type chart"],
  ["/gyms", "Gym guide"],
];

// The site's tools, on the board above every album page. Off the home page it starts with the
// way back to the album, and the page you are on carries a sunflower underline.
export default function SiteNav({ backHref }) {
  const path = usePathname();
  return (
    <nav
      aria-label="Site"
      className="flex flex-wrap items-center gap-x-5 gap-y-3"
    >
      {/* On phones the way back takes its own line, so the three tools never break apart. */}
      {path !== "/" && (
        <div className="w-full sm:w-auto">
          <BackLink href={backHref} />
        </div>
      )}
      {LINKS.map(([href, label]) => (
        <Link
          key={href}
          href={href}
          aria-current={path === href ? "page" : undefined}
          className="-my-3 rounded py-3 text-sm font-semibold text-white/85 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white aria-[current=page]:text-white aria-[current=page]:decoration-sun aria-[current=page]:decoration-2"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
