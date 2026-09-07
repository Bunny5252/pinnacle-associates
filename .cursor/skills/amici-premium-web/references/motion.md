# Motion

## Signature easing

`cubic-bezier(0.16, 1, 0.3, 1)` — buttons, reveals, menus (~0.6–0.9s).

## Patterns

- **Sticky scrub:** ScrollTrigger (or scroll progress) without fighting CSS sticky; scrub transforms with `quickSetter` / `quickTo`, not per-frame React state.
- **Content fade:** Hero copy opacity/scale/y out early.
- **Section reveal:** Fade + slight rise on enter; batch siblings.
- **Pill text-roll:** Dual-line translate on hover (optional).
- **Panel hover:** Expand column / clip-path wipe on dark service rows.
- **Header:** Transparent over light hero; solid ink after handoff; optional hide-on-scroll-down.

## Reduced motion

- Collapse tall scrub tracks to one viewport.
- Skip parallax/mouse nudge; show final calm frame.
- Keep opacity transitions ≤150ms or none.

## Performance

- Prefer transforms/opacity; avoid layout thrash.
- Large PNGs: reasonable `sizes`, consider later compression outside this skill.
