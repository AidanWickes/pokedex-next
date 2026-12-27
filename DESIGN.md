---
name: Pokédex
description: The original Pokémon as a binder of original, tactile trading cards.
colors:
  sunset-apricot: "#fdba74"
  sunset-rose: "#fda4af"
  binder-glow: "#f472b6"
  card-cream: "#fffaf3"
  sleeve-white: "#ffffff"
  ink: "#1c1917"
  ink-soft: "#44403c"
  ink-muted: "#57534e"
  ink-quiet: "#78716c"
  rule-line: "#e7e5e4"
  track-stone: "#f5f5f4"
  ember-ink: "#431407"
  selection-blush: "#fecdd3"
  halftone-dot: "rgb(0 0 0 / 0.07)"
  selection-ink: "#4c0519"
  gold-light: "#fef08a"
  gold-mid: "#fbbf24"
  gold-deep: "#ca8a04"
  gold-ink: "#451a03"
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
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "4.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'SOFT' 50"
  headline:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'SOFT' 50"
  title:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
    fontVariation: "'SOFT' 50"
  card-name:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.55
    fontVariation: "'SOFT' 50"
  card-name-compact:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    letterSpacing: "-0.025em"
    fontVariation: "'SOFT' 50"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  label-small:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
  caption:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
    fontFeature: "'tnum'"
  caption-compact:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 400
rounded:
  art: "8px"
  face: "12px"
  card: "16px"
  card-large: "24px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  type-badge:
    backgroundColor: "{colors.type-fire-soft}"
    textColor: "{colors.type-fire-ink}"
    typography: "{typography.label-small}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
  filter-chip:
    backgroundColor: "rgb(255 255 255 / 0.6)"
    textColor: "{colors.type-normal-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  filter-chip-hover:
    backgroundColor: "{colors.sleeve-white}"
  filter-chip-active-all:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sleeve-white}"
  filter-chip-active-type:
    backgroundColor: "{colors.type-psychic-soft}"
    textColor: "{colors.type-psychic-ink}"
  search-input:
    backgroundColor: "{colors.sleeve-white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.face}"
    padding: "12px 16px 12px 48px"
  card-face:
    backgroundColor: "{colors.card-cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.face}"
    padding: "10px"
  card-face-large:
    backgroundColor: "{colors.card-cream}"
    rounded: "{rounded.card}"
    padding: "16px"
  rarity-label:
    backgroundColor: "{colors.gold-light}"
    textColor: "{colors.gold-ink}"
    typography: "{typography.label-small}"
    rounded: "{rounded.pill}"
    padding: "2px 8px"
  info-sheet:
    backgroundColor: "{colors.sleeve-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "40px"
  cry-button:
    backgroundColor: "{colors.track-stone}"
    textColor: "{colors.type-normal-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  cry-button-hover:
    backgroundColor: "{colors.rule-line}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sleeve-white}"
    typography: "{typography.label}"
    rounded: "{rounded.art}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.ink-soft}"
  stat-track:
    backgroundColor: "{colors.track-stone}"
    rounded: "{rounded.pill}"
    height: "8px"
---

# Design System: Pokédex

## Overview

**Creative North Star: "The Collector's Binder"**

The site is a cherished collection, not a database. Every Pokémon is a card you would slide into a sleeve: a type-coloured frame, a cream face, an art window printed with halftone dots, and a foil that wakes up when you reach for it. The home page is a binder spread of those cards; the detail page lifts one card out and lays it beside its information sheet, and the evolution chain is a row of smaller cards from the same set.

The mood is nostalgic and crafted. It should feel like childhood card collecting, made with care, without borrowing any official card design. Warmth comes from a late-afternoon orange-to-rose backdrop with a fine paper grain; craft comes from physical details (frames, halftone, foil, tilt) that reward a second look. Everything that isn't a card stays quiet so the cards carry the colour.

Density is generous on the binder page (cards breathe at 12–24px gaps) and focused on detail pages (one large card, one sheet). Motion is reserved for moments that feel physical: a card tilting toward your hand, a card growing out of the binder into its own page.

**Key Characteristics:**
- Original trading cards are the core unit of the interface, at three sizes.
- Type colour is the only saturated colour system; the chrome around it is warm neutrals.
- Soft serif (Fraunces) for names and headings, Inter for everything you read or operate.
- Physical texture: paper grain, halftone dots, reverse-holo foil.
- Motion that behaves like handling a card, switched off for reduced-motion users.

## Colors

A warm sunset backdrop, quiet stone and cream neutrals, and one saturated system: eighteen paired type colours.

### Primary
- **Sunset Apricot → Sunset Rose** (`sunset-apricot` to `sunset-rose`): the page backdrop, a 120° gradient behind everything, with a white top-left glow, a `binder-glow` pink glow bottom-right and a 7% paper grain on top. It is the "table" the binder rests on; it never appears inside a card.

### Secondary
- **The Type Palette** (`type-*-soft` / `type-*-ink`): each of the 18 Pokémon types owns a pale tint and a deep ink from the same hue. Tints fill card art windows, detail-page card stands and badges; inks are text on those tints. Each type also owns a frame gradient (light tint to deep tone, top-left to bottom-right) used for card frames and stat bars, for example fire runs amber to red and water runs sky to deep blue. Dual-type Pokémon take their frame and tint from the first type only.

### Tertiary
- **Collector's Gold** (`gold-light`, `gold-mid`, `gold-deep`, `gold-ink`): reserved for legendary and mythical Pokémon. Gold replaces the type frame and fills the "Legendary"/"Mythical" label.

### Neutral
- **Card Cream** (`card-cream`, Tailwind `bg-card-cream`): every card face. Never pure white, so cards read as printed card stock against the white information sheet.
- **Sleeve White** (`sleeve-white`): the detail page's information sheet, the search field and hovered filter chips.
- **Ink** (`ink`): headings, names, primary text and the dark "All types" chip.
- **Ink Soft / Muted / Quiet** (`ink-soft`, `ink-muted`, `ink-quiet`): Pokédex entries, labels and species lines, then dex numbers and placeholder text.
- **Ember Ink** (`ember-ink`, Tailwind `text-ember-ink/80`): any text sitting directly on the sunset backdrop (subtitle, back link, previous/next), tinted from the backdrop instead of grey.
- **Rule Line / Track Stone** (`rule-line`, `track-stone`): dividers on the sheet and empty stat-bar tracks.
- **Selection Blush** (`selection-blush` with `selection-ink`): text selection.

### Named Rules
**The One Saturated System Rule.** Saturated colour comes only from the type palette and Collector's Gold. Chrome (search, chips, links, buttons) stays neutral or translucent white.

**The Gold Is Earned Rule.** Gold appears only on Pokémon the data marks legendary or mythical. Never use it for decoration, emphasis or a "featured" card.

**The Ink On Tint Rule.** Text on a type tint always uses that type's ink, never grey or black.

## Typography

**Display Font:** Fraunces (with Georgia, serif), self-hosted from `src/app/fonts/`: latin, optical-size axis kept, weights 500–600, soft-corner axis fixed at 50 (66 KB)
**Body Font:** Inter (with system-ui, sans-serif)

**Character:** Fraunces brings the warmth of an old field guide or card-set title, softened so it never turns stiff; Inter keeps every number, label and control crisp. The serif is for names; the sans is for everything else.

### Hierarchy
- **Display** (600, 72px desktop / 48px mobile, line-height 1, −0.025em): the "Pokédex" title on the binder page only.
- **Headline** (600, 48px desktop / 36px mobile, line-height 1): the Pokémon's name on its detail page, followed by its dex number in Ink Quiet at medium weight.
- **Title** (600, 20px): section headings on the sheet ("Base stats", "Evolution").
- **Card Name** (600, 18px desktop / 15px on two-column mobile, 24px on the large card, 14px on mini cards): names inside cards.
- **Body** (400, 16px, line-height 1.625, max 65ch): Pokédex entries and general copy.
- **Label** (600, 14px): chips, buttons, the cry button, large badges.
- **Label Small** (600, 12px): type badges and the rarity label on cards.
- **Caption** (400, 12px; 11px on mobile cards, 14px on the large card; tabular figures for numbers): dex numbers, species lines, the card's "Total".

### Named Rules
**The Names In Serif Rule.** Fraunces is used for Pokémon names and section headings, and for nothing operational. Buttons, chips, numbers and data stay in Inter.

**The Tabular Numbers Rule.** Every dex number, stat and total uses tabular figures so columns and card corners align.

## Layout

A single centred column, max 1152px wide, with 16px side margins (24px from 640px). Pages have 40px of top and bottom padding (56px from 1024px).

- **Binder page:** title, search, then type chips, then the card grid. The grid has 2 columns on phones (12px column gap, 20px row gap), 3 from 640px and 4 from 1024px (24px gaps). On phones the type chips become one sideways-scrolling row; from 640px they wrap and centre.
- **Detail page:** a back link, then one information sheet. From 768px the sheet splits into two equal halves: a type-tinted halftone stand holding the large card (max 320px wide) and the information column. The evolution row spans both halves beneath. On phones everything stacks and the evolution stages run top to bottom with down chevrons. Previous/next links sit under the sheet.
- **Narrow cards:** at 320px a grid card is about 140px wide. The header, species row and footer wrap instead of truncating: the dex number drops under a long name, the rarity label under the species, a second type badge under the first. Names are never cut off.
- **Touch:** on coarse pointers (`coarse:` variant in Tailwind) chips, the cry button and previous/next links grow to a 44px minimum height; the back link carries a 44px tall hit area.
- **Rhythm:** tight inside groups (4–8px), generous between groups (24–40px), with more space above a section heading than below it.

## Elevation & Depth

Depth is physical and warm. Shadows are tinted with deep rose rather than grey, so they read as cards lying on the sunset backdrop. Cards are the only lifted objects; the chrome is flat or nearly flat.

### Shadow Vocabulary
- **Card at rest** (`box-shadow: 0 10px 15px -3px rgb(76 5 25 / 0.2), 0 4px 6px -4px rgb(76 5 25 / 0.2)`): every trading card.
- **Card in hand** (`box-shadow: 0 20px 40px -12px rgb(76 5 25 / 0.35)`): a card under the pointer while it tilts.
- **Sheet** (`box-shadow: 0 20px 25px -5px rgb(136 19 55 / 0.15), 0 8px 10px -6px rgb(136 19 55 / 0.15)`): the detail page's information sheet.
- **Field** (`box-shadow: 0 1px 2px 0 rgb(136 19 55 / 0.1)`): the search input.
- **Art window inset** (`box-shadow: inset 0 2px 4px 0 rgb(0 0 0 / 0.1)`): the recessed art window inside each card.

### Named Rules
**The Cards Lift, Chrome Stays Flat Rule.** Only cards and the information sheet cast shadows. Chips, badges, buttons and links never do.

## Shapes

Rounded rectangles throughout, nested from outer to inner: a card frame is 16px (24px on the large card, 12px on mini cards), its cream face 12px (16px large, 8px mini), and its art window 8px. Badges, chips, the cry button and stat bars are full pills. The information sheet is 16px. Halftone dots (1px dots on a 9px grid at 7% black) are the one recurring pattern, used only in art windows and the detail-page card stand.

## Components

### Trading Card (signature component)
Tactile collectibles: a card you want to pick up.
- **Anatomy:** gradient frame (type frame, or Collector's Gold if rare), then a cream face holding: the name in Fraunces and the dex number top-right; a recessed, halftone art window in the type tint; the species line (with a gold rarity label if rare); and a footer with type badges and "Total" base stats.
- **Sizes:** small for the binder grid; large on the detail stand (bigger padding and type); mini in the evolution row (no number, species or total).
- **Hover:** tilts up to ±7° toward the pointer in 3D (transform eases with a 500ms expo-out curve and follows the pointer at 120ms), lifts to the "card in hand" shadow, shows a soft glare that follows the pointer, and reveals a rainbow reverse-holo foil behind the artwork at 45% (colour multiplied, so the Pokémon itself stays crisp). Rare cards keep the foil at 20% even at rest.
- **Navigation:** clicking a card morphs it into the large card on its detail page (420ms, expo-out, a brief 3px blur mid-flight). Evolution mini cards morph the same way. The current Pokémon's mini card is outlined in Ink and not a link.
- **Reduced motion:** no tilt, no morph; foil and glare remain.

### Type Badges
- **Style:** pill, type tint background, type ink text, capitalised type name. Small (12px) on cards; medium (14px) on the large card and the sheet.

### Chips (type filter)
- **Unselected:** 60% white over the backdrop, dark stone text (the Normal type's ink), a small dot in the type's deep tone; full white on hover.
- **Selected:** a type chip takes its tint and ink with a 2px inset ring in the ink colour; "All types" turns solid Ink with white text. Single-select; clicking the selected type clears it.

### Inputs / Fields
- **Search:** white, 12px radius, no border, the field shadow, a 20px magnifier icon inset left. Focus shows a 2px Ink outline offset 2px.

### Navigation
- **Back link and previous/next:** Ember Ink text with a 16px chevron, no underline, darkening to Ink on hover; previous/next also get a 40% white wash on hover. A small "← → to browse" hint with key caps sits between them from 768px.

### Buttons
- **Primary (error page "Try again"):** solid Ink, white label, 8px radius; softens to Ink Soft on hover.
- **Cry button:** Track Stone pill with a speaker icon and "Play cry"; Rule Line on hover.

### Stat Bars
- **Style:** 8px pill track in Track Stone, filled with the type's frame gradient, scaled against a maximum of 255. Value in tabular figures to the left.

## Do's and Don'ts

### Do:
- **Do** present every Pokémon as a Trading Card, with the frame and tint from its first type.
- **Do** keep card faces Card Cream (#fffaf3) and the information sheet Sleeve White, so the card reads as printed stock.
- **Do** tint text that sits on the backdrop with Ember Ink at 80%, never grey.
- **Do** use tabular figures for every number.
- **Do** give every focusable element the 2px Ink outline at a 4px offset, and keep reduced-motion users free of tilt and morph.
- **Do** let card text wrap rather than truncate, and give touch controls a 44px target with `coarse:min-h-11`.
- **Do** name each card's view transition `card-<id>` and keep that name unique on the page.

### Don't:
- **Don't** copy the official Pokémon Trading Card Game layout: no HP corner, energy symbols, attack boxes or weakness rows.
- **Don't** use Collector's Gold for anything but legendary and mythical Pokémon.
- **Don't** introduce a second saturated colour system for chrome; buttons, chips and links stay neutral.
- **Don't** put foil over the artwork itself; it lives behind the Pokémon so the art stays crisp.
- **Don't** add shadows to chips, badges or buttons.
- **Don't** set controls, numbers or data in Fraunces.
