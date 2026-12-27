# Pokédex

A fast, searchable Pokédex for every Pokémon (all 1025), built with the Next.js App Router and data from [PokeAPI](https://pokeapi.co/).

**Live demo:** [pokedex-next-eosin.vercel.app](https://pokedex-next-eosin.vercel.app/)

![Home page: search box above a grid of Pokémon cards](docs/home.png)

![Detail page for Charizard: artwork, type badges, height, weight and base-stat bars](docs/detail.png)

## Features

- **Collectible cards:** every Pokémon is an original trading-card design with a frame coloured by type, a halftone art window and its species and base stat total. Cards tilt toward the pointer, with a reverse-holo foil that shimmers behind the artwork. Legendary and mythical Pokémon get gold cards with a permanent foil.
- **Browse, search and filter:** find any Pokémon by name (`char`) or number (`6`, `#006`), and filter by type. The search lives in the URL (`/?type=fire&q=char`), so it survives the back button and can be shared.
- **Detail pages:** official artwork, species and Pokédex entry, colour-coded type badges, height and weight in metric units, base stats as bars, the full evolution chain as mini cards with how each stage evolves, a button to play the Pokémon's cry, and previous/next links (or the ← → keys).
- **Smooth navigation:** the card you click grows into the large card on its detail page using React's `<ViewTransition>` and the browser View Transitions API. Turned off for visitors who prefer reduced motion.
- **Share previews:** every page has its own generated preview image (`next/og`) for links shared on Slack, X or LinkedIn, with the artwork, types and species.
- **Static by default:** the home page and every species' detail page are prerendered at build time. Forms and names (`/pokemon/pikachu`, `/pokemon/10034`) render on demand and are then cached.
- **Every state handled:** a 404 page for unknown Pokémon, and an error page with a retry button if PokeAPI is down.
- **Accessible:** semantic lists and description lists, labelled search, result counts announced to screen readers, visible keyboard focus, and no hover animation when the user has turned on reduced motion.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, React Server Components, `generateStaticParams`)
- [React 19](https://react.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- `next/image` for optimised, responsive artwork; `next/og` for share images
- Fraunces (headings) and Inter (body) via `next/font`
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
| `npm test` | Unit tests for search, type filter, evolution chains and names |

## Project structure

```
src/
├── app/
│   ├── layout.js              Shared page shell and metadata
│   ├── page.js                Home: fetches the list of every species
│   ├── not-found.js           404 page
│   ├── error.js               Error page with retry
│   ├── opengraph-image.js     Share image for the home page
│   └── pokemon/[id]/
│       ├── page.js            Detail page and static params
│       └── opengraph-image.js Share image per Pokémon
├── components/
│   ├── PokemonGrid.js         Client component: search, type filter and the card grid
│   ├── TradingCard.js         The card: type frame, foil, tilt
│   ├── Evolution.js           Evolution chain
│   ├── CryButton.js           Plays the Pokémon's cry
│   ├── TypeBadge.js           Coloured type label
│   ├── KeyboardNav.js         ← → keys for previous/next
│   └── BackLink.js            "All Pokémon" link
└── lib/
    ├── pokemon.js             Data fetching, search, evolution, names, type colours
    ├── og.js                  Font loading for share images
    └── pokemon.test.mjs       Tests (npm test)
```

## Credits

Data from [PokeAPI](https://pokeapi.co/). Pokémon and Pokémon character names are trademarks of Nintendo, Creatures Inc. and GAME FREAK inc. This is an unofficial fan project, made for learning and not for profit.
