# Tasks

## 1. Token files

- [x] 1.1 Create `src/design-tokens.dark.css` declaring all neutral,
      sage-ramp, semantic alias (`--accent`, `--accent-hover`,
      `--accent-active`, `--accent-bg`, `--accent-border`, `--accent-fg`),
      status (`--warn`, `--info`, `--highlight`), motion, radius, and
      shadow tokens with the dark-variant values from the plan.
      Verify by `grep -c '^\s*--' src/design-tokens.dark.css`
      returning at least 25.

- [x] 1.2 Create `src/design-tokens.light.css` with the same token
      names but the light-variant values. The semantic aliases
      resolve to different sage rungs; neutral values use the cream
      palette. Verify by comparing the output of
      `grep -oE '^\s*--[a-z0-9-]+' src/design-tokens.{dark,light}.css`
      — both files declare the same set of token names.

- [x] 1.3 Create `src/design-tokens.ts` re-exporting the raw sage
      ramp values, the neutral values for both variants (as
      `neutralDark` and `neutralLight` objects), the status hues,
      the font families, the motion durations and easings, and the
      radius + shadow values. Verify by running
      `npx tsc --noEmit src/design-tokens.ts` with no errors.

## 2. Wire into the landing page

- [x] 2.1 In `index.html`, add `<link rel="preconnect">` for
      `fonts.googleapis.com` and `fonts.gstatic.com`, and a
      `<link rel="stylesheet">` loading Fraunces (variable, with
      `opsz` + `soft` axes) and Inter (variable, full weight range)
      with `display=swap`. Verify by opening devtools Network tab
      in dev and confirming two font requests complete.

- [x] 2.2 In `src/index.css`, import `./design-tokens.light.css`
      (landing page runs light) and add a Tailwind v4 `@theme`
      block that re-exports neutrals, accent, and status tokens as
      `--color-*` and font tokens as `--font-*`, radius as
      `--radius-*`. Verify by `npm run build` producing utility
      classes like `bg-bg`, `text-accent`, `font-display`.

- [x] 2.3 Update `src/App.tsx` to use the new tokens:
      - Nav bar + body use `bg-bg` and `text-text`
      - Hero `<h1>` uses `font-display` (Fraunces)
      - Card titles use `font-display`
      - Card hover transitions use `--border-hover` and
        `--shadow-md` via Tailwind arbitrary values
      - Logo invert removed if site is light (logo should render
        black on cream); verify visually that logo is visible.
      Verify by `npm run dev` and inspecting each surface.

## 3. Documentation + verification

- [x] 3.1 Add `src/design-tokens.README.md` documenting: the two
      variants, the semantic-only usage rule for `--warn` / `--info`
      / `--highlight`, the copy-first distribution model, and the
      in-scope / out-of-scope site list. Verify by linking from
      `README.md` and confirming no broken links.

- [x] 3.2 Run `npm run typecheck` and `npm run build` with no
      errors and inspect the landing page in dev to confirm:
      - Fraunces renders on hero + card titles
      - Sage accent visible on card hover borders
      - Light cream background (not dark neutral) on body
      - No black-on-black or white-on-white regressions
