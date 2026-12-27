# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A personal showcase. The primary audience is Aidan and fellow Pokémon fans browsing for pleasure, not a specific evaluator such as a recruiter. Visitors arrive at the home page or through a shared link to one Pokémon, on desktop or phone, and browse, search and click through entries and evolutions.

## Product Purpose

A browsable, searchable Pokédex where every Pokémon is presented as an original collectible trading card. It exists to be enjoyable to explore and to show finished, crafted work. Success means a visitor keeps clicking from card to card because it is a pleasure to.

## Positioning

Not another data table of Pokémon: each entry is an original card design, with the card itself carrying the navigation (it grows into its detail page, and evolution chains are cards too). All data is real and the site is fully static, so it is fast everywhere.

## Operating Context

- Deployed on Vercel from `main`: https://pokedex-next-eosin.vercel.app/
- Data comes from PokeAPI at build time; official artwork from `assets.pokemon.com`; cries from the PokeAPI cries repository.
- Visitors often arrive from links shared on Slack, X or LinkedIn, so each page has its own generated share image.

## Capabilities and Constraints

- Search by name or number and filter by type, with both kept in the URL.
- Detail pages: species, Pokédex entry, height, weight, base stats, evolution chain, cry, previous/next (also the ← → keys).
- No backend, accounts or user data. PokeAPI is the only data source.
- Scope today is the original 151 (prerendered); other Pokémon render on demand through links.
- **Scope will expand to more generations later.** New work must not hard-code 151 in layout, copy or logic; anything that does today (such as the "All 151 original Pokémon" subtitle and the list fetch limit) is a known place to change.
- Open decision: how a larger collection is organised (by generation, paging or another way).

## Brand Commitments

- Site name: "Pokédex".
- An unofficial fan project: keep the trademark notice crediting Nintendo, Creatures Inc. and GAME FREAK, and never use official logos.
- The card design is original and must not copy the official Pokémon Trading Card Game layout (no HP corner, energy symbols or attack boxes).

## Evidence on Hand

- Real data and artwork only, from PokeAPI and `assets.pokemon.com`.
- README screenshots in `docs/`.
- No testimonials, visitor numbers or reviews exist; do not invent any.

## Product Principles

1. **Browsing is the product.** Every Pokémon should be a pleasure to find and to look at.
2. **Real data only.** Every fact on screen comes from PokeAPI; never invent stats, lore or rarity.
3. **Original, not imitation.** A fan tribute in its own visual language, never a copy of official card or game designs.
4. **Static and fast.** Prerender what can be prerendered; interactions respond without waiting on the network.
5. **Built to grow.** Nothing should assume the collection stays at 151.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast, full keyboard use, meaningful screen-reader names, and reduced-motion preferences honoured (card tilt and morph transitions switch off).
