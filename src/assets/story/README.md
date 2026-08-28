# Story Slide Images — `src/assets/story/`

These 4 images are the banner artwork shown at the top of each Story-phase
slide card ("Maya & Theo's Real-Life Math Challenge"). They are
placeholders — replace them with real artwork any time; the app
hot-reloads automatically.

## Exact spec (matches the reference module 1:1)

| Property | Value |
|---|---|
| Dimensions | **1600 × 420 px** (landscape banner, ~3.8 : 1) |
| Format | PNG (JPG also works) |
| File names | `1.png`, `2.png`, `3.png`, `4.png` |
| Displayed size | Full card width × ~210px tall (desktop), scales down responsively on mobile — `object-fit: cover`, so keep the important subject matter vertically centered |
| Rounded corners | Top corners only (handled automatically by CSS — don't bake rounding into the image) |

If a file is missing or fails to load, the app automatically shows a
graceful "🖼️ Image coming soon" placeholder instead of breaking — see
`SlideImage` in `StoryPhase.jsx`.

## Suggested AI-image prompts

Use these with your preferred image generator (Midjourney, DALL·E,
Stable Diffusion, etc.), or hand off to a designer:

**1.png — Maya & Theo at the Shopping booth**
> A bright, friendly cartoon illustration for a Grade 6 math app: two kids
> (a girl and a boy, ages ~11) looking excitedly at a "25% OFF" price tag
> on a jacket hanging at a colourful school-fair market stall, shopping
> bags and price tags scattered around, warm afternoon light, flat vector
> illustration style, vibrant purple-blue palette, wide landscape
> composition, no readable text beyond the simple "25% OFF" tag.

**2.png — Ollie the owl reveals the Everywhere-Math secret**
> A friendly cartoon owl wearing round glasses, pointing at floating
> dollar-sign, percent-sign, and division-sign icons swirling around a
> chalkboard, magical sparkle effects, flat vector illustration style,
> blue palette, wide landscape composition, no readable text needed
> beyond simple symbols.

**3.png — Three real-life quests side by side**
> A clean flat-vector infographic-style illustration showing three
> friendly icons side by side: a glowing shopping bag with a price tag
> (Shopping), a cash register with a ledger book (Business), and a small
> cartoon rocket ready for launch (Space), each glowing softly in a
> different accent colour, playful and educational, warm orange palette,
> wide landscape composition.

**4.png — Maya & Theo racing to the market stall and launch pad**
> A joyful cartoon illustration of two kids cheering and running toward a
> festive market stall with a toy rocket on a launch pad in the
> background, confetti in the air, sunset colours, flat vector
> illustration style, green palette, wide landscape composition, no
> visible text.

## Replacing an image

Just overwrite `1.png` / `2.png` / `3.png` / `4.png` in this folder with
your new artwork at the same 1600×420px size — `StoryPhase.jsx` imports
them directly, so no other code changes are needed.
