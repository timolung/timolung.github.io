# Proposal

## Why

The Lung Family sites (this landing page, `chinese`, future `cdramas`,
future photography site) currently each pick their own colors, fonts,
hover behavior, and radii ad-hoc. The result: `chinese` is cold black
and white, this landing page is the same, everything reads clinical
instead of warm. Family-of-personal-sites should feel of a piece.

A shared token set lets each site pick up the same palette, type
family, and motion primitives without tightly coupling them into a
monorepo or a component library.

## What Changes

- Add a `src/design-tokens.css` to `timolung.github.io` that declares
  all color, typography, motion, radius, and shadow tokens as CSS
  custom properties, wired into Tailwind v4 via `@theme`.
- Add a `src/design-tokens.ts` export exposing the raw values for
  JS-side consumers.
- Ship both **dark** and **light** variants of the neutral + accent
  palettes. Sites hard-pick one at build time by importing the
  variant they want — no runtime toggle for v1.
- Apply the tokens to `timolung.github.io` immediately as the
  canonical reference implementation. Choose the **light** variant
  for this site (warmer landing-page feel).
- Document the copy-first adoption model and the per-site plan
  (which sites adopt, which are exempt).

**Out of scope for this change** (separate changes later):

- Applying tokens to the `chinese` repo (its own change, in its own
  openspec root).
- Applying tokens to `cdramas` (doesn't exist yet).
- Applying tokens to the photography site (doesn't exist yet).
- Touching `shayandtimo` or `baby-calendar` at all — documented
  exemptions.
- Extracting tokens to a shared npm package. Copy-first for v1.

## Capabilities

### New Capabilities

- `design-tokens`: The canonical set of color, typography, motion,
  radius, and shadow tokens that define the Lung Family visual
  language. Owns the palette rules, the dark + light variants, the
  Fraunces + Inter font pairing, and the copy-first adoption model.
  Consumer sites import the tokens file and hard-pick a variant.

### Modified Capabilities

<!-- None. No existing specs in this project. -->

## Impact

- **Code (this repo)**:
  - New `src/design-tokens.css` and `src/design-tokens.ts`
  - `src/index.css` imports the tokens and switches the `@theme`
    block to reference them
  - `src/App.tsx` and card styles updated to use the new tokens
    (neutral backgrounds, sage accents on hover, Fraunces display
    font on `<h1>` and card titles)
  - `index.html` adds the Google Fonts preconnect + `<link>` for
    Fraunces + Inter (variable fonts, swap display)
  - Logo-invert behavior re-evaluated for light mode (logo stays
    black on light bg, no invert)

- **Dependencies**:
  - No npm additions. Fonts come from Google Fonts CDN.
  - No third-party services beyond the existing GH Pages free tier.
  - Zero cost.

- **Downstream repos** (not changed here, documented for coordination):
  - `chinese`: separate change in its own openspec root will swap its
    neutrals/accents to the dark variant.
  - Future sites adopt the tokens from day one.
  - `shayandtimo` + `baby-calendar`: untouched.

- **Breaking changes**: none in a shipping sense. The landing page
  will look visually different after this change — that's the point.
