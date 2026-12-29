# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People playing the Pokémon games. A player is partway through a game (often on the console, with a phone or laptop beside them) and needs an answer now: what is this Pokémon weak to, what beats it, how does it evolve. They pick the game they are playing once, then search or tap through Pokémon in short, purposeful visits.

## Product Purpose

A game companion: a Pokédex that helps people play the games. Every answer is for the game the player chose, because types, the type chart, moves and locations differ between games. Success means a player gets the right answer for their game in seconds and goes back to playing.

## Positioning

Most Pokédex sites show today's data whatever game you are playing. This one adapts to the game you pick (Red & Blue's type chart is not Scarlet & Violet's), and presents each Pokémon as an original sticker in an album that is quick to search and pleasant to use. All data is real and the site is static, so it is fast everywhere.

## Operating Context

- Deployed on Vercel from `main`: https://aidanwickes-pokedex.vercel.app/
- Data comes from PokeAPI at build time; official artwork from `assets.pokemon.com`; cries from the PokeAPI cries repository.
- Visitors often arrive from links shared on Slack, X or LinkedIn, so each page has its own generated share image.

## Capabilities and Constraints

- Base stats and sticker totals as the chosen game has them (Gen 1's single Special, later stat changes).
- A game picker ("Playing: Red & Blue"), remembered in the browser and carried in the URL (`?game=red-blue`), so shared links open in the same game. Until a player picks, the newest games are shown. Game-specific facts follow it: a Pokémon's types and its type matchups (weak to, resists, immune to) by that game's chart.
- Search by name or number and filter by type, with both kept in the URL.
- Detail pages: species, Pokédex entry, type matchups, where to find it in the chosen game (place, method, levels, encounter rate, version exclusives; or how to evolve it when it isn't in the wild), height, weight, base stats, the moves it learns in the chosen game (level-up, TM/HM/TR, egg, tutor, with that game's power, accuracy, PP, type and category), evolution chain, cry, previous/next (also the ← → keys).
- PokeAPI has no location data for some newer games (Scarlet & Violet, Legends: Arceus, Brilliant Diamond & Shining Pearl); the page says so rather than implying the Pokémon can't be caught.
- Team builder (`/team`): up to six Pokémon per game, saved in the browser, with the team's weak spots, counters for the types it should watch out for (Pokémon in that game that resist them, added in a tap), and type coverage by that game's chart; pick up to four moves per member from what it learns in that game, and coverage follows those moves (members without moves count their own types); add or remove from any detail page; share it, moves included, as a link (`/team?game=&team=25.thunderbolt,94`) that opens the team for someone else without overwriting theirs.
- **Type chart:** the full attacking × defending type chart for the game you're playing (Gen 1's 15 types up to today's 18), a quick check of what any one- or two-type defender is weak to, resists and is immune to, and a note on every matchup that has changed since.
- Evolution methods as they work in the player's game: location evolutions (Magnezone at Mt. Coronet, Leafeon at the Moss Rock) in the games that use them, stones and items in the games that replaced them, and the full condition (friendship, time of day, held item, known move, trade partner), all from PokeAPI's per-game evolution data.
- Gym guide: every gym leader of the chosen game in order with their first-battle team, a type-based setup of Pokémon available in that game to bring, and how the player's saved team matches up, with a confirmed option to save the setup as their team.
- Pokémon that aren't in the chosen game (not in its Pokédex, not found in it, and not bred or evolved from a family member that is; Let's Go and the Gen 8–9 games count every Pokémon their data holds, HOME transfers and events included, so Brilliant Diamond & Shining Pearl has all 493 of Gens 1–4) are left out of the album by default; a switch ("Only Pokémon in {game}", on by default, `?all=1` when off) brings them back, faded. They also fade in the evolution chain, and their detail page says so.
- No backend, accounts or user data. PokeAPI is the data source, except gym leader teams, which come from the games' decompiled data (pret), Serebii and Pokémon Database, cross-checked.
- Scope is every species in the National Dex (1025 today), all prerendered; forms render on demand through links.
- New work must not hard-code a count in layout, copy or logic: derive it from the data.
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

1. **Right for your game.** Anything that differs between games follows the game the player picked; never show one game's answer as if it held for all.
2. **Real data only.** Every fact on screen comes from PokeAPI; never invent stats, lore or rarity.
3. **Original, not imitation.** A fan tribute in its own visual language, never a copy of official card or game designs.
4. **Static and fast.** Prerender what can be prerendered; interactions respond without waiting on the network.
5. **Built to grow.** Nothing should assume a fixed number of Pokémon.
6. **Answers first.** What a player needs mid-game (matchups, evolution, where to find it) comes before what is nice to read.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast, full keyboard use, meaningful screen-reader names, and reduced-motion preferences honoured (card tilt and morph transitions switch off).
