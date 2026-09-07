---
name: amici-premium-web
description: >-
  Apply Amici’s premium marketing-site taste: cinematic heroes, named palettes,
  architecture storytelling, pill CTAs, and rich motion. Use whenever building or
  restyling a landing page, marketing site, hero, footer, or portfolio — especially
  construction, architecture, real estate, or agency sites — or when the user says
  premium, rich look, like FIND, Septiembre, Normal is Boring, Smeulders, Shibam,
  Hybrid C, Ink Mono, or amici-premium-web. Prefer this skill over generic
  frontend-design defaults for those briefs.
---

# Amici premium web

Encode a distinctive, production-grade marketing site. Do not invent a random “AI agency” look.

## Before designing (checklist)

Ask only what is missing (skip if the user already answered):

1. **Hero archetype** — see `references/hero-archetypes.md`
2. **Palette** — see `references/palettes.md`
3. **Type pair** — see `references/type-pairs.md`
4. **Brand constraints** — keep their name/copy/assets; never steal reference logos or marketing copy

If they say **Hybrid C** (Pinnacle default): `cinematic-sticky` hero + Ink Mono + architecture storytelling below the fold + Shibam polish on metrics/CTAs.

## Workflow

1. Read `references/taste.md`, then only the archetype / palette / type / motion files you need.
2. Lock tokens (colors, fonts, easing, section rhythm) before rewriting many components.
3. Implement chrome (header, buttons, footer) with the token system.
4. Hero next if in scope — density and motion must match the archetype (no thin building strip).
5. Below-fold: project-first panels/lists over card grids; Lora/serif for quotes or italic emphasis when the type pair allows.
6. Verify desktop + mobile; respect `prefers-reduced-motion`.

## Output expectations

- One clear visual direction, not a mashup of every reference at once (Hybrid C is the allowed blend).
- Brand is hero-level, not a tiny nav wordmark.
- Generous spacing; sharp content structure; **pills for CTAs only**.
- Real photography / project imagery as the main visual idea.

## Related skills

- Use GSAP skills (`gsap-scrolltrigger`, `gsap-react`) for sticky scrub / reveals.
- Use `frontend-design` only if you need mockup orchestration; this skill wins on taste.
