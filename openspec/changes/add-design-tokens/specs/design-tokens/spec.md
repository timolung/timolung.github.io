# Spec Delta

## Purpose

The canonical set of color, typography, motion, radius, and shadow
tokens that define the Lung Family visual language. Shipped as CSS
custom properties + a TypeScript export; consumed by copy-first
distribution across in-scope family sites.

## ADDED Requirements

### Requirement: Token file exports

The system SHALL expose tokens via two files: a CSS file that
declares all tokens as custom properties (consumable by any
CSS-in-JS or Tailwind `@theme` pipeline), and a TypeScript file that
re-exports the raw literal values for JS-side callers.

#### Scenario: CSS consumer

- **WHEN** a site imports the CSS token file into its global stylesheet
- **THEN** every token declared by the system is available as a CSS
  custom property for use in site-authored CSS or Tailwind arbitrary
  values

#### Scenario: TypeScript consumer

- **WHEN** a site imports the TypeScript token file in application code
- **THEN** every token value is available as a named string export
  with the same literal value as the CSS counterpart

### Requirement: Dark and light neutral variants

The system SHALL define a warm-charcoal neutral palette in two
variants — "dark" (page-on-black) and "light" (page-on-cream) — and
SHALL let each consumer site hard-pick one variant at build time.

#### Scenario: Site picks the dark variant

- **WHEN** a site imports the "dark" variant
- **THEN** page background, surfaces, borders, and text tokens
  resolve to the warm-charcoal-on-dark values

#### Scenario: Site picks the light variant

- **WHEN** a site imports the "light" variant
- **THEN** the same token names resolve to the warm-cream-on-light
  values with equivalent contrast relationships

#### Scenario: No runtime mode toggle

- **WHEN** any consumer site loads
- **THEN** only one variant's values are active; the site does not
  switch variants in response to user preference, system
  `prefers-color-scheme`, or any in-app toggle

### Requirement: Sage accent palette

The system SHALL define a single accent palette based on a
desaturated sage (hue in the 110–130° range, saturation 10–20%) with
a six-rung tonal ramp and semantic aliases that map "which rung is
default / hover / background / foreground" for both the dark and
light variants.

#### Scenario: Accent default resolves per variant

- **WHEN** a consumer references the `--accent` alias under the dark
  variant
- **THEN** it resolves to a mid-to-light rung that reads clearly on a
  warm-charcoal background
- **AND WHEN** the same alias is referenced under the light variant
- **THEN** it resolves to a mid-to-deep rung that reads clearly on a
  cream background

#### Scenario: Accent on accent background

- **WHEN** text is rendered on `--accent-bg` using `--accent-fg`
- **THEN** the contrast ratio meets WCAG AA for normal text

### Requirement: Supporting hues are semantic only

The system SHALL define at most three additional hues — a
complementary rose for warnings, an analogous slate-blue for
informational marks, and a triadic warm sand for rare emphasis — and
SHALL restrict their use to semantic contexts. The tokens exist so
each site uses the same color for the same meaning, not as
decoration.

#### Scenario: Warning state

- **WHEN** a consumer surfaces a warning
- **THEN** the UI uses `--warn` (dusty rose) for the signal and no
  other color

#### Scenario: Decoration misuse

- **WHEN** a consumer uses `--info` or `--highlight` as a background
  color for an ordinary surface
- **THEN** the usage violates the spec; the token file's
  accompanying README documents this restriction

### Requirement: Typography pairing

The system SHALL define a body font (Inter, variable) and a display
font (Fraunces, variable) pairing, exposed as `--font-sans` and
`--font-display` tokens, with explicit fallback stacks that keep
sites readable before web fonts load.

#### Scenario: Default text uses the body font

- **WHEN** a consumer renders any text without an explicit font
  override
- **THEN** it resolves to Inter (or the fallback system sans stack
  if Inter has not loaded)

#### Scenario: Display text uses the serif

- **WHEN** a consumer renders a page title, hero text, or card
  title using `font-family: var(--font-display)`
- **THEN** it resolves to Fraunces (variable) with its optical-size
  axis targeted at the rendered pixel size

#### Scenario: FOUT fallback

- **WHEN** a page loads before the Google Fonts response arrives
- **THEN** the page renders in the fallback stack without visible
  reflow jumps beyond what `font-display: swap` normally produces

### Requirement: Motion primitives

The system SHALL define duration + easing tokens for three speeds
(fast, base, slow) and a hover / active / focus behavior convention
that every consumer follows for consistent feel.

#### Scenario: Card hover

- **WHEN** a consumer applies the card hover behavior to a tappable
  tile
- **THEN** the tile translates up by 2 pixels, its border shifts to
  `--border-hover`, and a shadow at `--shadow-md` fades in over
  `--duration-base`

#### Scenario: Keyboard focus

- **WHEN** a user tabs to any focusable control on any consumer site
- **THEN** a 2px solid `--accent` outline with 2px offset appears
  (via `:focus-visible`, not `:focus`, so mouse clicks don't keep
  the ring)

### Requirement: Shape primitives

The system SHALL define radius tokens (`sm`, `md`, `lg`) and shadow
tokens whose colors derive from the warm-neutral `--bg`, not from
cold grays, to preserve the warm family across elevation.

#### Scenario: Shadow color stays warm

- **WHEN** a consumer uses `--shadow-md` on any surface
- **THEN** the shadow color derives from `rgba(15, 13, 10, N)` — the
  warm near-black — not a desaturated neutral gray

### Requirement: Copy-first distribution

The system SHALL be distributed via file copy during v1. The
canonical files live in `timolung.github.io`; consumer sites hold
their own copy that they manually sync when the canonical changes.
The system SHALL NOT be published as an npm package or a git
submodule in v1.

#### Scenario: A new site adopts the tokens

- **WHEN** a new in-scope site is created
- **THEN** its author copies the two token files from
  `timolung.github.io` into the new site's source tree and adds a
  top-of-file provenance comment naming the source commit

#### Scenario: Tokens change in the canonical location

- **WHEN** the token values change in `timolung.github.io`
- **THEN** each consumer site's maintainer manually copies the
  updated files into their own repo; no automated sync runs

### Requirement: Scope boundary

The system SHALL document which sites are in scope (adopt the
tokens) and which are explicitly out of scope (keep their existing
palettes).

#### Scenario: In-scope site

- **WHEN** a site is `timolung.github.io`, `chinese`, `cdramas`, or
  the future photography site
- **THEN** it is in scope and SHOULD adopt the tokens

#### Scenario: Out-of-scope site

- **WHEN** a site is `shayandtimo` (wedding) or `baby-calendar`
- **THEN** it is explicitly out of scope; the tokens MUST NOT be
  applied to it unless the owner separately re-opens the scope
  decision
