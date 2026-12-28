---
name: Pokédex
description: Every Pokémon as a playground sticker album of gloss die-cut stickers in numbered slots.
colors:
  album-board: "#1b3a8c"
  board-navy: "#12296a"
  album-page: "#fbfcff"
  sticker-white: "#ffffff"
  sunflower: "#f6c21c"
  sunflower-bright: "#ffd447"
  cherry: "#c8102e"
  type-normal-soft: "#f5f5f4"
  type-normal-ink: "#292524"
  type-fire-soft: "#ffedd5"
  type-fire-ink: "#9a3412"
  type-water-soft: "#dbeafe"
  type-water-ink: "#1e40af"
  type-electric-soft: "#fef9c3"
  type-electric-ink: "#854d0e"
  type-grass-soft: "#dcfce7"
  type-grass-ink: "#166534"
  type-ice-soft: "#cffafe"
  type-ice-ink: "#155e75"
  type-fighting-soft: "#fee2e2"
  type-fighting-ink: "#991b1b"
  type-poison-soft: "#f3e8ff"
  type-poison-ink: "#6b21a8"
  type-ground-soft: "#fef3c7"
  type-ground-ink: "#92400e"
  type-flying-soft: "#e0f2fe"
  type-flying-ink: "#075985"
  type-psychic-soft: "#fae8ff"
  type-psychic-ink: "#86198f"
  type-bug-soft: "#ecfccb"
  type-bug-ink: "#3f6212"
  type-rock-soft: "#fefce8"
  type-rock-ink: "#713f12"
  type-ghost-soft: "#ede9fe"
  type-ghost-ink: "#5b21b6"
  type-dragon-soft: "#e0e7ff"
  type-dragon-ink: "#3730a3"
  type-dark-soft: "#e4e4e7"
  type-dark-ink: "#27272a"
  type-steel-soft: "#f1f5f9"
  type-steel-ink: "#1e293b"
  type-fairy-soft: "#fce7f3"
  type-fairy-ink: "#9d174d"
typography:
  display:
    fontFamily: "Lilita One, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Lilita One, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.1
  title:
    fontFamily: "Lilita One, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.33
  sticker-name:
    fontFamily: "Lilita One, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-lead:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
rounded:
  pill: "9999px"
  tab: "12px"
  sticker-xs: "12px"
  sticker-sm: "18px"
  slot: "22px"
  page: "26px"
spacing:
  slot-inset: "6px"
  gutter: "20px"
  page-pad: "24px"
  sheet-pad: "40px"
  page-gap: "40px"
components:
  album-page:
    backgroundColor: "{colors.album-page}"
    textColor: "{colors.board-navy}"
    rounded: "{rounded.page}"
  album-page-band:
    backgroundColor: "{colors.sunflower}"
    textColor: "{colors.board-navy}"
    typography: "{typography.title}"
    padding: "12px 28px"
  sticker-sm:
    backgroundColor: "{colors.sticker-white}"
    textColor: "{colors.board-navy}"
    typography: "{typography.sticker-name}"
    rounded: "{rounded.sticker-sm}"
    padding: "6px"
  sticker-lg:
    backgroundColor: "{colors.sticker-white}"
    textColor: "{colors.board-navy}"
    rounded: "{rounded.page}"
    padding: "10px"
  sticker-xs:
    backgroundColor: "{colors.sticker-white}"
    textColor: "{colors.board-navy}"
    rounded: "{rounded.sticker-xs}"
    padding: "4px"
  number-chip:
    backgroundColor: "{colors.sticker-white}"
    textColor: "{colors.board-navy}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  type-badge:
    backgroundColor: "{colors.type-fire-ink}"
    textColor: "{colors.sticker-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  divider-tab:
    backgroundColor: "{colors.type-fire-soft}"
    textColor: "{colors.type-fire-ink}"
    rounded: "{rounded.tab}"
    padding: "8px 9px"
  divider-tab-active:
    backgroundColor: "{colors.type-fire-ink}"
    textColor: "{colors.sticker-white}"
    rounded: "{rounded.tab}"
    padding: "12px 9px 8px"
  divider-tab-all-active:
    backgroundColor: "{colors.sunflower}"
    textColor: "{colors.board-navy}"
    rounded: "{rounded.tab}"
  search-field:
    backgroundColor: "{colors.sticker-white}"
    textColor: "{colors.board-navy}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 56px 0 48px"
  button-sun:
    backgroundColor: "{colors.sunflower}"
    textColor: "{colors.board-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  button-sun-hover:
    backgroundColor: "{colors.sunflower-bright}"
  board-pill:
    textColor: "{colors.sticker-white}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
---

# Design System: Pokédex

## Overview

**Creative North Star: "The Playground Sticker Album"**

The Pokédex is a sticker album you would have traded at school: a royal-blue album board printed with small white sparkles, bright white album pages with a sunflower header band and a red page number, and on every page a grid of dashed, numbered slots, each holding one gloss die-cut sticker. Every Pokémon is a sticker card with a thick white die-cut edge, its artwork on a type-coloured Ben-Day dot print, its name in chunky printed lettering on the type's pale tint. Legendary and mythical Pokémon earn silver holo foil instead of white.

The world is tactile and a little playful but always legible. Stickers sit slightly askew in their slots, peel up at the top-right corner under the pointer to show the printed slot beneath, and grow out of the album into their own page when clicked. The album shows one page of 12 stickers at a time, with the pages still to come stacked beneath it, and turns like a real album: the page lifts from its left edge and swings away. Everything that is printed (names, numbers, headings, measurements) is set in Lilita One; everything that is read (entries, labels, controls) is set in Inter.

It refuses the white database grid with badges on soft grey, and it refuses the official trading card game layout: these are stickers in an album, not cards in a game.

**Key Characteristics:**
- Royal-blue sparkle board as the only backdrop; white album pages float on it.
- Sunflower header band on every album page and info sheet; red page numbers at the foot.
- Dashed printed slots, each captioned with its dex number.
- Gloss die-cut stickers: white edge, Ben-Day dot print behind the art, gloss sheen, corner peel on hover.
- Silver holo foil reserved for legendary and mythical Pokémon.
- Lilita One for print, Inter for reading.

## Colors

A saturated primary-school palette: one royal blue board, one white page, sunflower and cherry as printed accents, and eighteen type inks that carry every Pokémon's identity.

### Primary
- **Album Board Blue** (#1b3a8c): the board behind everything, overlaid with the sparkle pattern (white four-point stars and dots at 10–16% opacity, 96px tile) and a soft white radial glow at the top. Also the colour of drawn controls (the search magnifier and clear button, select chevrons, the text caret) and, at reduced opacity, every printed line and tint on a page: slot outlines at 22%, dashed rules and field borders at 20%, empty-slot borders at 25%, table row lines at 10%, soft pills and panels at 6–8% (darker on hover), slot captions at 80% and the hidden corner number at 45%. Wherever this file writes "board-N%" or "board blue at N%", it means this blue.
- **Board Navy** (#12296a): the print ink. All body and heading text on album pages (including muted text at 80% and 70%), sticker names, number chips, the keyline round the album title, and the focus ring inside album pages.

### Secondary
- **Sunflower** (#f6c21c): album page header bands, the album title fill, primary action buttons, the active "All types" tab, text selection, and the focus ring on the board. Navy on sunflower measures 8.16:1; sunflower on the board 6.23:1.
- **Sunflower Bright** (#ffd447): hover state of sunflower buttons only.

### Tertiary
- **Cherry** (#c8102e): the printed page number at the foot of each album page (5.73:1 on the page). Nothing else.

### Neutral
- **Album Page White** (#fbfcff): the album page and info sheet surface.
- **Sticker White** (#ffffff): the die-cut sticker edge, number chips, the search field, and white text on the board and on type inks.

### Type inks
Each of the eighteen types has a pale **soft** tint (`type-*-soft`, the sticker's text panel and the resting divider tab) and a dark **ink** (`type-*-ink`, Tailwind 800, 900 for rock) used for type badges, active divider tabs, stat bars (in the Pokémon's first type in the chosen game; the bars and totals show that game's stats, with Gen 1's single Special listed after Speed) and type-coloured text. White on every ink measures at least 6.85:1 (electric is the lowest). Two further type shades live only in the type table and are not text colours: a mid **bar** shade (the share-image sticker print) and a two-stop **frame** gradient (the sticker's art panel, e.g. amber-300 to red-500 for fire).

### Named Rules
**The Printed Ink Rule.** White text on a type colour always sits on the type's ink, never on its bar or frame shade. The lighter shades are art, not text grounds.

**The One Red Rule.** Cherry prints page numbers and nothing else. Errors, emphasis and links stay navy.

## Typography

**Display Font:** Lilita One 400 (with system-ui, sans-serif), loaded through `next/font` as `--font-display`
**Body Font:** Inter (with system-ui, sans-serif)

**Character:** Lilita One is chunky, rounded and printed, like album lettering and sticker names; Inter is the quiet reading voice for entries, labels and controls. Numbers in both faces use tabular figures.

### Hierarchy
- **Display** (Lilita One 400, 3.75rem rising to 6rem at 640px, line-height 1): the album title only, printed in sunflower inside a navy keyline (0.12em stroke painted under the fill) with a soft navy drop.
- **Headline** (Lilita One 400, 2.25rem rising to 3.75rem, line-height 1.1): the Pokémon name on its info sheet band, with the dex number beside it one step smaller.
- **Title** (Lilita One 400, 1.5rem rising to 1.875rem): album page band titles and info sheet section headings ("Base stats", "Evolution"); the band's range ("#001 – #012") sits beside it at 1.125–1.25rem. Measurements ("1.7 m") use this face at 1.5rem.
- **Sticker name** (Lilita One 400, 1.0625rem rising to 1.25rem; 1.875rem on the large sticker; 1rem on mini stickers, line-height 1.25): the name printed on each sticker's text panel.
- **Body** (Inter 400, 1rem, line-height 1.5): page copy, empty and error messages.
- **Body lead** (Inter 400, 1.125rem, line-height 1.625, max 65ch): the Pokédex entry on the info sheet.
- **Label** (Inter 600, 0.75rem; 0.8125rem on divider tabs; 0.875rem on buttons and the large sticker's badges): type badges, divider tabs, buttons, stat names (Inter 400 at 0.875rem in navy at 80%).

### Named Rules
**The Print and Read Rule.** If it would be printed on the album (a name, a number, a heading, a measurement, a page number) it is Lilita One. If it is read or operated (an entry, a label, a button, a field) it is Inter.

**The Six-Rem Ceiling.** Display type never exceeds 6rem.

## Layout

A single centred column (max 1152px, 16px side padding, 24px from 640px; 40px top padding, 56px from 1024px). The album title and sticker count sit centred on the board above a 448px search field; the divider tabs run along the top edge of the first page, scrolling horizontally on narrow screens and centred from 1280px.

The album shows one page of 12 slots at a time (`PAGE_SIZE` in `src/lib/pokemon.js`), with up to two sheets of the pages still to come peeking 7px and 14px below it; the last page has none. The slot grid is 2 columns on phones (8px column gap, 16px row gap, 12px page padding), 3 columns from 640px and 4 from 1024px (20px gaps, 24px page padding). A search or type filter reopens the album at page 1 of its matches, titled with the type or "Search results" and paged the same way. The page is kept in the URL (`?page=`), and a detail page's back link returns to the album page that holds its sticker.

The info sheet is one album page: a sunflower band with the name and number, then two columns from 768px (the large sticker in its slot on the left, divided by a 2px dashed rule from the entry, measurements and base stats on the right), then the evolution line full width under another dashed rule. Previous and next links sit on the board below.

Touch targets are at least 44px on coarse pointers. No horizontal overflow at 320, 390 or 1440px; text survives 200% zoom.

### Named Rules
**The Album Page Rule.** Content lives on white album pages; the board holds only the title, the search, site-wide controls (the game picker, the "Your team", "Type chart" and "Gym guide" links, and the key hints), the back link and page-to-page navigation. Stickers are never placed loose on the board in the site (share images are the one exception).

## Elevation & Depth

Depth is physical paper, not interface chrome. Album pages float on the board with one soft, low shadow; stickers are stuck down with a shadow that follows their die-cut outline; on hover a sticker lifts, straightens and peels. Every shadow is soft and navy-tinted. Nothing uses a hard offset shadow.

### Shadow Vocabulary
- **Album page** (`box-shadow: 0 24px 40px -24px rgb(0 0 0 / 0.55)`): every album page, info sheet and state card.
- **Search field** (`box-shadow: 0 10px 24px -12px rgb(0 0 0 / 0.5)`, deepening to `0 14px 28px -12px rgb(0 0 0 / 0.6)` on focus): the search field on the board. It has a board-blue caret, its own board-blue clear button (replacing the browser's) while it holds text, and a `/` key cap while empty; `/` anywhere on the album focuses it.
- **Sticker at rest** (`filter: drop-shadow(0 1px 1px rgb(18 41 106 / 0.25)) drop-shadow(0 6px 7px rgb(18 41 106 / 0.26))`): follows the sticker's cut outline, including the peeled corner.
- **Sticker lifted** (`filter: drop-shadow(0 2px 2px rgb(18 41 106 / 0.2)) drop-shadow(0 16px 16px rgb(18 41 106 / 0.34))`): on hover, with a 6px rise.
- **Artwork** (`drop-shadow(0 6px 8px rgb(18 41 106 / 0.3))`): the Pokémon art on its print.
- **Album title** (`text-shadow: 0 0.08em 0.18em rgb(8 20 60 / 0.45)`).

### Named Rules
**The Stuck-Down Rule.** Shadows describe paper resting on paper: soft, navy-tinted, offset only downward. A sticker gains depth by lifting off its slot, never by a hard offset block.

## Shapes

Everything is rounded like die-cut paper. Album pages and the large sticker use 26px corners; slots 22px; small stickers 18px with a 13px inner face; mini stickers 12px with an 8px face; divider tabs round only their top corners (12px); badges, chips, buttons and the search field are full pills. A sticker's face radius is always smaller than its edge radius so the white die-cut border reads evenly.

Lines on a page are printed, not ruled: 2px dashed board blue at 20–22% (slot outlines, column and section dividers, the stat bar track).

### Named Rules
**The Die-Cut Rule.** Every sticker is a rounded face inside a white (or foil) edge of 4–10px. No square corners, no thin hairline borders.

## Components

### Sticker (signature)
A gloss die-cut sticker card in three sizes: small in the album slot (6px edge), large on the info sheet (10px edge), mini in the evolution line (4px edge, name and badges only).
- **Structure:** white edge; art panel with the type's frame gradient, a Ben-Day dot print (10px white dots at 40%, masked to fade in from the top) and the artwork; a number chip (white at 90%, navy Lilita, top-left); a text panel on the type's soft tint with the name, the species in navy at 80%, a rarity label, type badges and "Total" (hidden below 640px).
- **Tilt:** each sticker rotates by `((id × 7) mod 5 − 2) × 0.6°` (−1.2° to 1.2°), the same every visit.
- **Hover:** rises 6px, straightens to 0°, and the top-right corner peels back 1.6rem: the corner is masked away so the slot shows through, and a paper flap (pale grey-white gradient, darkest along the fold, 45% rounded tip) folds over it. A gloss glare sweeps across in 800ms; a soft sheen sits at the top-left at rest.
- **Current:** in the evolution line the current Pokémon's mini sticker is not a link and carries a 3px navy outline offset 4px.
- **Morph:** clicking a sticker morphs it into the large sticker on the info sheet through a shared view transition (420ms, with a 3px blur at 30%).

### Foil (rarity)
Legendary and mythical stickers replace the white edge with silver holo foil (a pastel rainbow layer at 60% over a silver gradient) that drifts on a 6s alternating loop, and carry a silver foil pill reading "Legendary" or "Mythical" in navy.

**The Foil-Is-Earned Rule.** Foil marks real rarity from the species data and nothing else: never decoration, never a hover effect.

### Slots
A dashed 2px outline (board blue at 22%, 22px corners) that every sticker sits in, captioned below with the dex number in Lilita (board blue at 80%, 5.82:1). A second copy of the number is printed under the sticker's top-right corner, hidden until the corner peels. Empty, not-found and error states show an empty slot.

### Album pages
White page (26px corners, album page shadow) with a sunflower header band (title left, range right, both Lilita) and a footer of page-turn controls: a sunflower "Previous page" pill, the cherry page number between en dashes, and a "Next page" pill (labels shorten to "Previous"/"Next" below 640px; an unavailable direction stays in place, invisible, so the number stays centred). Pages also turn with ← → on the keyboard (hinted below the album on fine pointers) and a sideways swipe on touch.

### Page turn (signature)
Turning is a React transition tagged `page-forward` or `page-back`, mapped to the view-transition classes `flip-forward` and `flip-back` (globals.css). Forward: the old page rotates from 0 to -90deg about its left edge under 3200px perspective, darkening to 72% brightness, uncovering the new page, which brightens from 80%. Back: the same in reverse, the previous page laying itself down over the current one. 640ms. Turning from the footer first scrolls the page top into view. The neighbouring pages' artwork is preloaded so a turned-to page lands fully printed. Reduced motion: the page changes instantly.

### Chips and badges
- **Type badge:** full pill, Inter 600, white on the type's ink, type name capitalised.
- **Number chip:** white pill on the art, navy Lilita with tabular figures.
- **Rarity label:** silver foil pill, navy Inter 600.

### Game picker
"Playing [game ▾]" on the board: centred under the album title on the home page, beside the site links; opposite the site links on the tool pages and detail pages (`GamePicker`). The label is Inter 600 at 0.875rem in white 85%; the control is a native `<select>` drawn as a white 40px pill (44px on touch) that hugs the chosen game's name (`field-sizing: content`, up to 15rem on phones, cut with an ellipsis past that; browsers without it size to the longest name) with navy Inter 600 text, a drawn board-blue chevron and the search field's shadow. Games are grouped by generation, newest first. The choice is kept in the browser and everything game-specific (sticker types, type tabs, matchups) follows it; pages prerender with the newest games and switch to the saved game right after loading. The game is also written to the URL (`?game=red-blue`, alongside the album's `page`, `q` and `type`), so a copied link opens in the same game; a game named in a link wins over the saved one and becomes the saved one.

### Type matchups
On the detail page's info column, straight after the Pokédex entry (`Matchups`). "Type matchups" in Lilita at the Base stats size, a one-line note naming the chosen game, then three rows (Weak to, Resists, Immune to) with an Inter 600 label column of 7rem from 640px. Each matchup is a type badge plus its multiplier in Lilita (×4, ×2, ×½, ×¼, ×0) on a board-6% pill; weaknesses sort strongest first, resistances smallest first. An empty row says "Nothing" in navy 80%.

### Type chart
`/types` reuses the detail page's album sheet: a sun header "Type chart", then two sections split by a 2px dashed board-20% rule. **Check a defender:** "Pick one or two types", two native `<select>`s drawn as white 44px pills (2px board-20% border, navy Inter 600, drawn board-blue chevron), the second offering "No second type"; under them the Matchups block for that type pairing in the chosen game. **Every matchup:** a note naming the game and how to read the grid (rows attack, columns defend). Under it, a list of how the game differs from today's chart, worked out from the charts: types not in the game yet, and each changed pair ("Ghost has no effect on Psychic in this game (super effective today)."). Then a legend, then the grid: a real `<table>` of the generation's types only, inside its own sideways scroller. Row headers are type badges in a sticky column on the page white; column headers are the type badge printed vertically (bottom to top). Cells are 36px squares with board-10% lines printing the multiplier in Lilita: ×2 on sunflower, ×½ on board-12%, ×0 white on navy, normal damage blank; every cell carries a visually hidden "Fire against Grass: super effective". Hovering or focusing a cell turns its row and column headers sunflower, tints the blank cells in that row and column board-6%, and outlines the cell in navy. The chart is one tab stop, and the arrow keys move between cells.

### Where to find it
On the detail page's info column, after Type matchups (`WhereToFind`). "Where to find it" in Lilita at the Base stats size, a note naming the chosen game, then a list of places between 2px dashed board-20% rules, earliest levels first: the place in Inter 600 ("Cerulean Cave · 1F"), and under it one line per way to meet it, "Walking · Lv 3–5 · 5% · In the morning, During the day", with the method in Inter 600 navy and the rest in navy 80% at 0.875rem. A version exclusive carries a small board-6% pill ("Blue only"). Gifts, trades, one-off and raid encounters show no percentage. After six places the rest fold behind a "Show N more places" pill (native `<details>`). Empty states, in navy 80%: "Not found in the wild in {game}. Evolve it from {previous stage} ({method})." with the stage linked, or "PokeAPI doesn't have location data for {game} yet."

### Moves it learns
A full-width section of the detail page, between the info grid and Evolution (`Moves`), set off by a 2px dashed board-20% rule. "Moves it learns" in Lilita at the Base stats size, a note naming the chosen game (and explaining "Evo" when a move is learned on evolving), then up to four tables, side by side in pairs from 1024px: By level, By TM & HM (or TM & TR, from the machines present), Egg moves, Move tutors. Columns: level or machine number, Move (Inter 600, with Physical/Special/Status under it in 0.75rem navy 80%), Type (type badge), Power, Acc., PP (right-aligned, tabular). On phones (below 640px) the Type column folds into the Move cell, the badge beside or above the category, and cells sit 6px apart instead of 8px, so the tables fit at 320px; a table that still can't fit scrolls sideways inside its own box rather than widening the page. Header row in 0.75rem Inter 600 navy 80% over a 2px dashed rule; rows split by 1px board-10% lines. Long tables show 30 (level), 12 (machines) or 8 rows, then a "Show all N" pill toggles the rest. Values are the chosen game's: power, accuracy, PP and type from PokeAPI past values, and before Gen 4 the category follows the move's type.

### Evolution line
Under each mini sticker, in 0.75rem Inter navy 80%, is how it evolves in the chosen game, in full ("Level up with high friendship during the day", "Trade holding a Metal Coat", "Use a Leaf Stone or Level up near the special rock in Eterna Forest"). The text is balanced and wraps within the 144px slot width. Several ways that work in the game are joined with "or". The first stage has none. The "Evolve it from X (…)" hint in Where to find it uses the same text.

### Not in this game
When a Pokémon isn't in the chosen game (`missingFrom` in `src/lib/games.js`: not in its Pokédex, PokeAPI version-group pokedexes with DLC dexes included; not found anywhere in it; not bred or evolved from a family member that is, unless it is newer than the game; and, in Let's Go and the Gen 8–9 games, whose data holds only their own Pokémon, with no learnset there), its sticker's art panel fades to 60% opacity and greyscale (300ms, none under reduced motion), and a navy pill, "Not in this game", in white Inter 600, overlaps the art's bottom edge. Stickers keep their slots so page numbers never move. Mini stickers (evolution chain) fade the same way and carry "Not in {game}" for screen readers only. On the detail page a soft board-6% panel above the cry button reads "Not in {game}." in bold, then that it may still be traded or transferred in; for a Pokémon newer than the game it says instead "It first appeared in Generation N, after this game."

### Team builder
`/team`, linked as "Your team" in the site links (see Navigation) on home and the tool pages, and from each detail page's "Add to team" / "See team (n)" pair next to the cry button. The page reuses the detail page's album sheet: a sun header "Your team", then four sections split by 2px dashed board-20% rules.
- **For {game}:** six numbered slots (2 columns on phones, 3 from 640px, 6 from 1024px). A filled slot is an xs sticker linking to the detail page, stretched to the row's height, with an underlined "Remove" under it. An empty slot is a dashed board-25% rounded box reading "Empty". Below, "Add a Pokémon": a white pill search field with up to 8 result rows (dex number, name, type badges). Pokémon not in the game and members already on the team are left out. When the team is full, one line says so instead.
- **Moves:** once the team has a member, each member's name (Inter 600) with up to 4 native `<select>`s drawn as white 44px pills (2px board-20% border, navy Inter 600, drawn board-blue chevron): one per picked move plus one "Pick a move", up to 4. Options are the moves it learns in the game, grouped by `<optgroup>` (By level, By machine, Egg moves, Move tutors), each "Name (Type)"; a move picked in another of its slots is disabled. Members sit in 1 column on phones, 2 from 640px, 3 from 1024px. While its moves load it says "Loading its moves…"; with no move data for the game it says so, and that Coverage counts its own types. Move lists come from a static `/pokemon/<id>/moves.json` per species (about 7 KB gzipped for Mew).
- **Weak spots:** a table of the attacking types at least one member is weak to, sorted worst first, with counts of members that are weak and that resist (immunities included). A navy "Watch out" pill marks types where two or more are weak and more are weak than resist. The types nobody is weak to fold behind a "Show N types none are weak to" pill (native `<details>`, same style as "Show N more places"), which adds their rows to the same table. A team weak to nothing says so in one line, with the whole table behind "Show all N types".
- **Counters:** between Weak spots and Coverage, for each "Watch out" type, "Against {type badge}" (Inter 600) over up to 4 rows split by board-10% lines: name (Inter 600) with "Immune", "Takes ×¼" or "Takes ×½" (xs, navy 80%), its type badges under it, and a board-8% "Add" pill on the right. Picks come from the game, not on the team, one per type pairing: immune first, then those adding the fewest new weak spots, then base stat total; legendary and mythical Pokémon come last. Columns: 1 on phones, 2 from 640px, 3 from 1024px. With a full team Add is disabled (transparent, navy 70%) and the note says to remove one; on a shared team Add is hidden and the note says to replace your team first. With nothing marked Watch out, one line says no counters are needed.
- **Coverage:** "Hits hard" and "No answer to", as type badges, from the types of each member's picked damaging moves (power and not Status); a member with none counts its own types. The note says so.

Teams are saved per game in localStorage (`pokedex-team`), up to 6, and picked moves apart from them (`pokedex-team-moves`, `{ [game]: { [id]: [move slugs] } }`), so older saved teams still load. Removing a member drops its moves.
- **Share team:** under the section note, when the team has a member, a board-8% pill "Share team" copies `/team?game=<id>&team=<ids>` (with the site's origin), each id followed by its picked move slugs after dots (`team=25.thunderbolt.body-slam,94`) and says "Link copied" beside it in a polite live region. If the clipboard is refused, it says "Copy the link below to share" and shows the link in a read-only white pill field that selects itself on focus.
- **Opening a share link:** a valid `team=` for the link's game (known Pokémon in that game, each once, up to 6; anything else dropped, ignored if nothing is left) shows that team in the slots instead of the saved one, headed "A shared team for {game}" with a note that the visitor's own team is kept. Moves lists the shared picks read-only (type badge and name; moves it doesn't learn in the game are dropped), and Weak spots and Coverage describe the shared team. Links without moves (`team=4,25,94`) still open. "Replace my team with this one" (pill) saves it with its moves and "Back to my team" (underlined) leaves it; both drop `team=` from the URL. While a shared team is shown, Remove and "Add a Pokémon" are hidden, so the saved team cannot change by accident.

### Gym guide
`/gyms`, on the detail page's album sheet: a sun header "Gym guide", a "For {game}" intro (what the picks are, that they come from anywhere in the game and leave out legendary, mythical, Ultra Beast and paradox Pokémon, the game's ordering note, and a link to Your team when none is saved), then one native `<details>` per gym split by 2px dashed board-20% rules, the first open. The summary row is "Gym N: Leader" in Lilita at the section-title size, the type badge, "City, Badge" in navy 80% at 0.875rem, a board-6% "Sword only"/"Shield only" pill where versions differ, and a drawn board-blue chevron that turns when open. Inside: a version or starter note; "Their team" as 2xs stickers (xs from 640px; on phones a 2px edge, tighter padding, a 0.8125rem name and 0.6875rem type badges, so 3 fit a row at 320px) in 3 columns, 6 from 1024px, 8px apart on phones and 16px from 640px, with "Lv N" under each in Lilita at board 80%, and a regional form or Tera Type named in Inter 600 at 0.75rem; "What to bring", up to six 2xs stickers in the same columns, linked to their pages with "Hits N of M hard" and "Resists …" in navy 80% at 0.75rem; a board-8% "Use this setup as my team" pill that, when a team is saved, becomes "Replace your N saved Pokémon with this setup?" with a "Yes, replace my team" pill and an underlined "Cancel" (focused), in a polite live region; then "Your team", one row per member split by board-10% lines: an underlined name link, a verdict pill (navy "Risky" in white, board-12% "Good, but careful" with a navy-50% inset ring, board-12% "Good match", board-4% "Neutral") and the reason in navy 80% ("Weak to Rock, but hits Geodude and Onix hard"). By type: Good match is weak to none of the leader's types and hits one of their Pokémon hard; Good, but careful is weak to just one of their types but hits over half their team hard (Water against Brock); Risky is any other weakness; Neutral is the rest. Games without gyms show one sentence instead.

### Key hint
"← → to turn pages" under the album and "← → to browse" centred between the previous/next links on detail pages (`KeyHint`), shown only on fine pointers from 640px (home) and 768px (detail). Two 28px key caps (white at 10% on the board, 1px white-40% border with a 3px lip at the bottom) carry drawn arrow icons, not text glyphs, followed by the action in Inter 0.875rem at white 80%. While ← or → is held the matching cap presses in: the lip thins to 1px, the cap drops 1px (not under reduced motion) and lightens to white 30%. Screen readers hear "Left arrow Right arrow to …".

### Game switch
Between the search field and the divider tabs, centred on the board: "Only Pokémon in {game}" in white 85% Inter 600 at 0.875rem (white on hover) after a 40×24px switch (a native checkbox with `role="switch"`; the track is white 25% off and sunflower on, with a white 20px knob that slides 16px and a soft drop shadow; no slide with reduced motion; the sunflower focus ring goes round the track). On by default: the album, search and divider tabs then hold only Pokémon in the chosen game. Off, every Pokémon returns and the absent ones fade (see Not in this game), and the URL carries `all=1`. Flipping it opens page 1. When a search finds nothing in the game but would elsewhere, the empty page says "No Pokémon in {game} match your search." with a "Show N from other games" text button that turns the switch off.

### Divider tabs (type filter)
A row of tabs along the album's top edge with 2px gaps, top corners rounded 12px, inset 20px from each end (36px on phones) so the end tabs stand on the page's flat edge, not its rounded corner. Height changes only at the top so every label shares one baseline: at rest a tab is 8px top padding in its type's soft tint with ink text; hover raises it 2px; active stands 12px and prints it in the type's ink with white text (44px and 50px tall on touch). Only the types of Pokémon in the chosen game get a tab (Red & Blue has no Steel, Dark or Fairy), plus a type a link asked for, so it can still be cleared. On narrow screens the strip scrolls sideways without a scrollbar, its ends fading out (1rem on the left, 2rem on the right) to show there is more, and opens scrolled to the chosen tab. "All types" is white at rest and sunflower when active. Tabs are toggle buttons (`aria-pressed`); a second press clears the filter.

### Inputs / Fields
- **Search:** a white 48px pill on the board with a board-blue magnifier drawn inline at the left, navy text, placeholder navy at 70% (5.40:1, the lowest text pair in the system), album search shadow.
- **Focus:** the global focus ring (3px sunflower, 3px offset on the board; navy inside album pages: 6.23:1 and 13.2:1).

### Buttons
- **Sunflower button:** full pill, sunflower with navy Inter 600 (0.875rem), hover to sunflower bright. Used for "Play cry" (with an inline speaker icon) and "Try again".
- **Text button:** navy Inter 600, underlined 4px below ("Clear filters").

### Navigation
- **Back link:** white at 85% Inter 600 on the board with an inline chevron; hover to white.
- **Site links** (`SiteNav`): "Your team", "Type chart" and "Gym guide" in white 85% Inter 600 at 0.875rem, underlined in white 40% 4px below, 20px apart; hover to white. On home they follow the game picker. On the three tool pages and on detail pages the row starts with the back link (on its own line on phones, so the three links stay together), opposite the game picker; on a tool page the current page is white with a 2px sunflower underline (`aria-current="page"`). A detail page's back link returns to the album page that holds its sticker.
- **Previous / next:** pills of white at 10% (20% on hover) on the board, white text, dex number then name (the name alone on phones), chevron on the outer side; below 768px a next link that can't fit beside the previous one wraps under it, right-aligned; keyboard arrows also browse, hinted between them from 768px with key caps.

### Stat bars
A dashed pill track (2px, board blue at 20%) holding a bar in the type's ink overprinted with the Ben-Day dots, scaled against the maximum base stat of 255.

### Share images
Generated by `next/og`: the board as a radial gradient (#2f55b5 to the board blue to navy), the name or title in sunflower Lilita, species in white Inter 500, type pills, and sticker cards (white edge, number chip, the type's bar shade with dots behind the art, name on the soft tint, soft navy shadow, small rotation). OgSticker resolves the type's Tailwind classes to hex from Tailwind's own palette rather than relying on `next/og` to read them.

### Motion
One ease-out curve throughout (`cubic-bezier(0.16, 1, 0.3, 1)`): 380ms for lift and tilt, 420ms for the peel and the morph, 640ms for a page turn, 800ms for the glare. With reduced motion, transitions and the foil loop stop, hover no longer moves the sticker, and view transitions are instant.

## Do's and Don'ts

### Do:
- **Do** put every Pokémon in a numbered slot on a white album page, as a sticker with a white (or foil) die-cut edge.
- **Do** use Lilita One for everything printed (names, numbers, headings, measurements) and Inter for everything read or operated.
- **Do** print white text on type colours only on the type's ink (at least 6.85:1).
- **Do** keep sunflower for header bands, primary buttons, the active "All types" tab, the title and the focus ring on the board; keep cherry for page numbers.
- **Do** draw page lines as 2px dashed board blue at 20–22%.
- **Do** keep shadows soft and navy-tinted, and let depth come from stickers lifting off their slots.
- **Do** use real PokeAPI data only, and derive counts from the data rather than writing 151.
- **Do** meet WCAG 2.2 AA: text at least 4.5:1, a visible focus ring (sunflower on the board, navy on pages), touch targets at least 44px on coarse pointers, and reduced-motion fallbacks for tilt, peel, foil and morph.
- **Do** draw icons as inline SVG strokes in currentColor.

### Don't:
- **Don't** use official Pokémon logos; this is an unofficial fan project.
- **Don't** copy the official trading card layout: no HP, energy symbols, attack boxes or weakness rows.
- **Don't** use rising-sun rays or radiating bursts behind anything.
- **Don't** apply foil to anything that is not legendary or mythical.
- **Don't** add eyebrow or kicker labels above headings.
- **Don't** use unicode symbols or emoji as icons.
- **Don't** use hard offset shadows.
- **Don't** set display type larger than 6rem.
- **Don't** place text on a type's bar or frame shade.
- **Don't** put content loose on the board; it belongs on an album page.
