# Real-Life Math Applications — Percentages, Rates & Ratios

Interactive Grade 6 Math module teaching students to **apply percentages,
rates, ratios, and profit & loss to everyday situations** — shopping
discounts, sales tax and tips, unit price ("better buy") comparisons,
speed/distance/time, recipe scaling, and running a small business.

Built with the same architecture, styling, and 5-phase learning flow as
the reference "Triangle Properties" module: **Wonder → Story → Simulate →
Practice → Reflect**.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
```

## What's inside

- **Wonder** — 5 curiosity-hook questions about everyday math (a jacket
  discount, a car's speed, a bake-sale profit, a "better buy" comparison,
  and why real engineers use this math), plus an "I Wonder! / I Think I
  Know! / Wow!" reaction row before revealing the CTA.
- **Story** — "Maya & Theo's Real-Life Math Challenge", a 4-slide story
  introducing the idea that percentages, rates, ratios, and profit/loss
  are the exact same tools used at a shop, running a stall, or launching
  a rocket — turn the real-world story into a math sentence, then solve
  it. Narrated by Ollie the owl, and it feeds directly into the 3
  Simulate missions below.
- **Simulate** — 3 hands-on, story-connected **quest missions** (real
  tap-to-price / build-the-register / launch-the-rocket gameplay, not
  plain multiple choice), all tied directly to the story:
  1. **🛒 Shopping Mission** — tap the correct sale price chip after
     working out a percent discount; a fact-family "bond" diagram
     previews your pick live before you lock it in, and a correct ring-up
     pops a little 🛍️ celebration animation.
  2. **💰 Business Mission** — pick exactly 2 of 4 expense tags that add
     up to the stall's total cost, then classify the result as a Profit
     or a Loss for a "Business Health" meter payoff.
  3. **🚀 Space Mission** — type in the missing speed, time, or distance
     on a number pad so the rocket hits its exact target; a correct
     answer launches a little 🚀 lift-off animation.
- **Practice** — 100 procedurally-generated questions (10 types × 10
  themed worlds) across 4 modes (Guided, Independent, Timed, Boss
  Battle). Every world's questions are dressed in that world's own
  objects — Grocery Aisle is always about groceries, Space Center is
  always about rockets, and so on — so the theme actually matches the
  world title throughout.
- **Reflect** — recap quiz, key takeaways, and a confidence check-in.

## The 10 practice question types

1. Percentage discount — find the sale price or the discount amount
2. Percentage tax/tip — find the total cost, or the price before tax/tip
3. Unit rate / Better Buy — find a unit price, or pick the cheaper deal
4. Speed, Distance & Time — find the missing quantity
5. Ratio scaling — scale a recipe/mixture ratio to a new batch size
6. Profit & Loss — find the profit/loss amount or the selling price
7. True / False — real-life math concept statements (numeric and
   conceptual)
8. Word problem — a real-life scenario with a missing value (change due,
   travel time, etc.)
9. Identify the operation — does this scenario need a percentage, a
   rate, a ratio, or profit & loss?
10. Data & Statistics — find the average (mean), or a missing data value

## Story artwork

Slide images live in `src/assets/story/1.png` … `4.png` and are currently
**placeholders** — replace them with your own generated artwork at the
same file names.

**Recommended size: 1600 × 420 px, landscape** (this is the exact spec the
reference module itself documents in the same folder — the image frame,
rounded top corners, and `object-fit: cover` treatment are all unchanged
from the reference). Anything close to this ~3.8:1 landscape ratio will
crop cleanly; keep the main subject centered.

Suggested scenes (see `src/assets/story/README.md` for full AI-image
prompts):
1. Maya & Theo at the Shopping booth, eyeing a "25% OFF" jacket tag
2. Ollie the owl revealing the Everywhere-Math secret ($, %, ÷ symbols)
3. Three real-life quests side by side — shopping bag, cash register, rocket
4. Maya & Theo racing to the market stall and launch pad, confetti in the air

If an image file is missing, the app gracefully shows an "Image coming
soon" placeholder instead of crashing.

## Narration & units

`src/utils/narration.js` holds every spoken (text-to-speech) string.
Symbols and units are always **spelled out in full words** there —
"dollars" never "$", "percent" never "%", "kilometers per hour" never
"km/h", "grams" never "g" — so narration reads naturally instead of
stumbling over symbols or abbreviations. On-screen-only text that is
never spoken (story highlights, mascot speech bubbles, question option
labels) can still use compact symbols like "$45" or "25%" for visual
punch, since it's read, not heard.

No pre-generated audio is bundled with this module (`src/utils/audioMap.js`
is empty). Narration calls simply no-op silently until you generate audio.

To generate narration audio:
1. Add `VITE_ELEVENLABS_API_KEY=...` to a `.env.local` file.
2. Run `npm run generate-audio`.
3. Run `npm run clean-audio` any time to remove orphaned audio files.

## Large-text / accessibility notes

Font sizes and tap targets are enlarged throughout the module for
readability — base sizes (question text, option buttons, story text,
wonder-phase text, buttons, badges) were all increased beyond the
reference module's defaults, and the **Simulate** and **Practice** (games)
phases go further still via a `.game-scale` marker class (see the
"LARGE-FONT / EASY-NAVIGATION OVERRIDES" section at the bottom of
`src/styles/globals.css`) — adjust the sizes there if you want to tune it
further. All new diagram and mission components are wired into this same
system.

The **Home** and **Audio** controls are combined with the phase-navigation
pill into one continuous header cluster (`AppHeader.jsx` composing
`TopBar.jsx` + `PhaseNav.jsx`), fixed to the top-center of the screen —
circular gold-ring buttons flank the pill on either side, rather than
sitting in separate screen corners.

The whole layout is responsive (see the `@media` blocks throughout
`globals.css`), matching the reference module's tablet/mobile breakpoints.

## Architecture

Same structure as the reference module:

```
src/
  config/          — characters, worlds/badges/modes, audio settings
  core/
    questions/      — procedural question bank + session/scoring helpers
    audio/          — narration hook
    hooks/          — keyboard & viewport helpers
  components/       — shared UI (buttons, diagrams, HUD, number pad, ...)
  features/
    wonder/  story/  simulate/  practice/  reflect/
  styles/          — design tokens + global CSS (theme-able)
```

Key differences vs. the reference module:
- `TopBar.jsx` + `PhaseNav.jsx` are still composed by `AppHeader.jsx`
  into one fixed, centered cluster (see "Large-text / accessibility notes"
  above) instead of three separately-positioned screen-corner elements.
- Shape-specific diagrams (`DimensionBondDiagram.jsx`,
  `TriangleDimsDiagram.jsx`, `ParallelogramDimsDiagram.jsx`,
  `BoxDiagram.jsx`) → generalised **`ValueBondDiagram.jsx`** (any
  "total ↔ parts" money/rate fact family), plus new
  **`BetterBuyDiagram.jsx`**, **`RatioScaleDiagram.jsx`**, and
  **`AverageDiagram.jsx`** for the new question types.
- `features/simulate/simulations/*` → `ShoppingMission.jsx`,
  `BusinessMission.jsx`, `SpaceMission.jsx`.
- `WonderPhase.jsx` keeps the "I Wonder! / I Think I Know! / Wow!"
  reaction row inside the question card.
