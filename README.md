# Pokédex

A Pokédex that helps you play the games: every Pokémon (all 1025), built with the Next.js App Router and data from [PokeAPI](https://pokeapi.co/).

**Live demo:** [aidanwickes-pokedex.vercel.app](https://aidanwickes-pokedex.vercel.app/)

Pick the game you're playing, and everything follows it: types, matchups, where to catch each Pokémon, the moves it learns and its base stats, as that game had them.

![Home page: a sticker album of Pokémon under a "Playing: Red & Blue" game picker, a search box and type tabs](docs/home.png)

![Gengar's page in Red & Blue: its sticker, type matchups by the Gen 1 chart and how to get it](docs/detail.png)

![Moves Gengar learns in Red & Blue, by level and by TM, with that game's power, accuracy and PP](docs/moves.png)

![The team builder: six Pokémon for Red & Blue, the team's weak spots and its type coverage](docs/team.png)

<img src="docs/mobile.png" width="320" alt="The album on a phone">

## Features

### For the game you're playing
- **Game picker:** 21 games from Red & Blue to Scarlet & Violet, remembered in the browser and carried in the URL (`?game=red-blue`), so shared links open in the same game.
- **Types and matchups as that game had them:** Clefairy is Normal before X & Y, and the type chart is the game's own (in Gen 1, Ghost moves don't affect Psychic).
- **Where to find it:** every place, method, level range and encounter rate in the chosen game, earliest levels first, with time-of-day and version-only notes. Evolved Pokémon point back to what to catch.
- **Moves it learns:** by level, by TM/HM/TR, egg moves and tutors, with the game's own power, accuracy, PP and type. Before Gen 4, physical or special follows the move's type.
- **Base stats as the game had them:** Gen 1's single Special stat, and older values for Pokémon whose stats changed later.
- **Only Pokémon in your game:** the album shows just the Pokémon you can get in the chosen game (151 in Red & Blue), with a switch to show the rest, faded. Each one's page says when it isn't in the game.
- **Team builder:** up to six Pokémon per game, with the attacking types that threaten the team and the types it can't hit hard, based on the moves you pick; share a team as a link.
- **Counters:** for each type your team should watch out for, the team builder suggests Pokémon from your game that resist it, and adds one in a tap.
- **Gym guide** (`/gyms`): each gym leader's team for the game you're playing, recommended Pokémon by type matchup, and Good / Risky / Neutral verdicts for your saved team.
- **Type chart** (`/types`): the type chart of the chosen game's generation, with a defender checker and notes on what differs from today's chart.
- **Evolution methods in full and for your game:** "Level up at Mt. Coronet" in Diamond & Pearl, "Use a Thunder Stone" in Scarlet & Violet.

### The album
- **Every Pokémon (1025):** original sticker designs in a page-turning album, twelve to a page, with search by name or number and type tabs. Search, type and page live in the URL.
- **Detail pages:** artwork, Pokédex entry, cry, height and weight, the evolution chain as mini stickers, and previous/next links (or the ← → keys).
- **Smooth navigation:** pages turn like paper, and a sticker grows into the large sticker on its page with React's `<ViewTransition>`. Both are turned off under reduced motion.
- **Share previews:** every page has its own generated image (`next/og`).
- **Static by default:** the home page, the team page and every species' page are prerendered. Forms and names (`/pokemon/pikachu`) render on demand and are then cached.
- **Accessible:** semantic tables and lists, labelled controls, visible keyboard focus, 44px touch targets and reduced-motion support.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, React Server Components, `generateStaticParams`)
- [React 19](https://react.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- `next/image` for optimised, responsive artwork; `next/og` for share images
- Lilita One (headings) and Inter (body) via `next/font`
- Node's built-in test runner (`node:test`), with no test framework added

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build, prerendering every Pokémon |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint with the Next.js Core Web Vitals rules |
| `npm test` | Unit tests for search, evolution chains, names, and the per-game rules (types, matchups, places, moves, stats, teams) |

## Project structure

```
src/
├── app/
│   ├── layout.js              Shared page shell and metadata
│   ├── page.js                Home: fetches the list of every species
│   ├── not-found.js           404 page
│   ├── error.js               Error page with retry
│   ├── opengraph-image.js     Share image for the home page
│   ├── team/page.js           Team builder
│   ├── types/page.js          Type chart
│   ├── gyms/page.js           Gym guide
│   └── pokemon/[id]/
│       ├── page.js            Detail page and static params
│       └── opengraph-image.js Share image per Pokémon
├── components/
│   ├── PokemonGrid.js         The album: search, type tabs, page turns
│   ├── TradingCard.js         The sticker
│   ├── GamePicker.js          "Playing" game picker, synced with ?game=
│   ├── Matchups.js            Type matchups for the chosen game
│   ├── WhereToFind.js         Places to catch it in the chosen game
│   ├── Moves.js               Moves it learns in the chosen game
│   ├── StatBars.js            Base stats for the chosen game
│   ├── GameNotice.js          "Not in this game" note
│   ├── TeamBuilder.js         Team slots, weak spots and coverage
│   ├── TeamButton.js          Add to team / remove from team
│   ├── TypeChart.js           The type chart grid and defender checker
│   ├── GymGuide.js            Gym leaders, picks and team verdicts
│   ├── Evolution.js           Evolution chain
│   ├── CryButton.js           Plays the Pokémon's cry
│   ├── TypeBadge.js           Coloured type label
│   ├── KeyboardNav.js, KeyHint.js  ← → keys for previous/next
│   ├── OgSticker.js           Sticker drawn in share images
│   └── BackLink.js            "All Pokémon" link
└── lib/
    ├── pokemon.js             Data fetching, search, evolution, names, type colours
    ├── games.js               The games and the per-game rules (pure functions)
    ├── evolution.js           Evolution methods per game
    ├── counters.js, typechart.js, gymplan.js  Counters, chart notes, gym picks
    ├── gyms.js                Gym leader data, with sources
    ├── useGame.js             The chosen game and the team, kept in the browser
    ├── og.js                  Font loading for share images
    └── *.test.mjs             Tests (npm test)
```

## Credits

Data from [PokeAPI](https://pokeapi.co/). Pokémon and Pokémon character names are trademarks of Nintendo, Creatures Inc. and GAME FREAK inc. This is an unofficial fan project, made for learning and not for profit.

Gym leader teams come from the [pret](https://github.com/pret) decompilations (Generations 1 to 4), [Serebii](https://www.serebii.net/) and [Pokémon Database](https://pokemondb.net/), each game cross-checked against a second source.
