# Design

## Context

See `proposal.md` for motivation. Key constraints:

- The landing-page repo (`timolung.github.io`) is the only repo this
  change edits. Other consumer repos adopt the tokens via separate
  changes in their own openspec roots.
- Tailwind v4 is the CSS framework. Its `@theme` directive lets us
  declare CSS custom properties that become tokenized utilities
  (e.g. `--color-sage-400` → `bg-sage-400`, `text-sage-400`).
- Full palette rationale (hex values, HSL, semantic aliases,
  typography choices, motion timings) lives in
  `~/.claude/plans/lung-family-design-system-draft.md`. Treat that as
  the source for the raw numbers; this design.md owns the *how* of
  distribution and consumption.

## Goals / Non-Goals

**Goals:**

- One definition of "the family palette" that multiple sites can
  pull in without a build-time coupling.
- Zero runtime cost beyond the font download.
- Dark + light variants defined together; each site hard-picks one.
- Consumer ergonomics: `var(--accent)` or `text-accent` just works
  regardless of variant.

**Non-Goals:**

- A React component library (buttons, cards, inputs as reusable
  pieces). Each site renders its own; tokens just make them look
  consistent.
- Runtime theme switching inside a site.
- Automated sync between consumer repos. Owner copies manually.
- Server-rendered theming based on user preference.

## Decisions

### 1. Variants ship as two CSS files, pick one at import time

**Decision:** Ship `design-tokens.dark.css` and
`design-tokens.light.css`. Each defines the same token names
(`--bg`, `--accent`, etc.) at the `:root` level with the values for
its variant. A site imports exactly one.

**Why:** Simpler than a single file with `.dark` / `.light` class
scopes or `prefers-color-scheme` media queries. We explicitly don't
support runtime toggling, so there's no value to loading both. Each
site's build pulls in ~1 KB of CSS and nothing conditional.

**Alternative considered:** one `design-tokens.css` scoped by
`@media (prefers-color-scheme: dark)` + light fallback. Rejected:
it forces every site to respect the system preference, which we
don't want. The landing page should always be light; `chinese`
should always be dark, regardless of the viewer's system.

### 2. TypeScript export mirrors the raw values, not the aliases

**Decision:** `design-tokens.ts` exports the raw six-rung sage ramp,
the neutral scale, the font families, durations, and radii as named
string literals. It does **not** export the `--accent` / `--accent-hover`
semantic aliases, because those are variant-dependent.

**Why:** JS consumers are rare in this system (most styling flows
through CSS). The ones that exist (e.g. chart libraries that need
inline hex) need literal values, not variant-conditional ones.
Trying to encode the "which rung is accent under which variant" in
TS adds a runtime hook for something that CSS already resolves for
free.

### 3. Tailwind v4 `@theme` block declares the Tailwind-visible tokens

**Decision:** The consumer site's `index.css` has:

```css
@import "tailwindcss";
@import "./design-tokens.light.css"; /* or .dark.css */

@theme {
  --color-bg: var(--bg);
  --color-surface: var(--surface);
  --color-accent: var(--accent);
  /* ...etc */
  --font-sans: var(--font-sans);
  --font-display: var(--font-display);
  --radius-lg: var(--radius-lg);
  /* ...etc */
}
```

This turns tokens into Tailwind utilities (`bg-bg`, `text-accent`,
`font-display`, `rounded-lg`).

**Why:** Tailwind v4's `@theme` is the modern way to hook custom
tokens into its utility generator. Without it, token usage is
confined to hand-written CSS or `className="bg-[var(--accent)]"`
arbitrary values — workable but ugly.

### 4. Fraunces + Inter via Google Fonts, variable fonts, `font-display: swap`

**Decision:** Load both families as variable fonts from Google Fonts
with `<link rel="preconnect">` to `fonts.googleapis.com` and
`fonts.gstatic.com`, and `display=swap` in the font URL. Fraunces
weight range `9..1000`, opsz `9..144`, soft `0..100`. Inter weight
`100..900`.

**Why:** Variable fonts cost one file each (~80 KB Fraunces, ~50 KB
Inter) and cover all weights. `font-display: swap` means the page
renders in the fallback stack immediately, then upgrades when the
font arrives. Preconnect shaves one RTT off the first-paint budget.

**Trade-off:** Fonts load from a third-party (Google). Alternative
is to self-host — a one-line copy of the WOFF2 files into
`public/fonts/` and adjust the `@font-face` declarations. Punt on
self-hosting until someone cares about zero-third-party-requests.

### 5. Light variant for the landing page; dark for `chinese` and `cdramas`

**Decision:** The landing page imports `design-tokens.light.css`.
`chinese` and `cdramas` import the dark variant.

**Why:** Landing page is family-facing, warm welcome. Learning apps
work better in dark (video surfaces, long reading sessions). This is
a soft convention — any site can flip if the author decides.

### 6. No semantic hues in the base ramp; add via `--warn`, `--info`, `--highlight`

**Decision:** Sage is the only decorative hue. Status colors are
three single tokens (`--warn` rose, `--info` slate-blue, `--highlight`
sand) picked via color theory (complementary, analogous, triadic
relative to sage). They don't come with scales; they're used
sparingly in specific semantic contexts.

**Why:** Multi-color palettes drift toward chaos. Limiting to one
decorative hue + three semantic tokens keeps every site visually
coherent without over-constraining author intent.

## Risks / Trade-offs

- **[Drift across sites because copy-first]** → Mitigation: provenance
  comment at the top of each copy names the source commit; owner
  sweeps for drift when any token value changes. Accept that some
  drift is fine until three sites feel the pain, then extract.
- **[Variant values diverge subtly over time]** → Mitigation: both
  variants defined in the same change, same spec, side-by-side in
  the plan. A single reviewer eye catches asymmetry during edits.
- **[Google Fonts outage / privacy concerns]** → Mitigation: fallback
  stack keeps sites readable without web fonts. Self-hosting is a
  trivial follow-up if we care.
- **[Tailwind v4 `@theme` syntax churns]** → Mitigation: consumer
  sites that pin an older Tailwind version may need a wrapper layer.
  Low risk — Tailwind v4 is stable as of this change.

## Migration Plan

- Apply to `timolung.github.io` immediately as part of this change.
- Separate OpenSpec changes in `chinese` and future repos pull their
  own copy of the token files. Those changes reference this spec by
  name (`design-tokens`) in their proposals.
- No data migration. Pure stylistic change; no API impact.

## Open Questions

- **Self-hosting fonts** — defer. Revisit if the Google Fonts CDN
  ever causes measurable latency or someone objects on privacy.
