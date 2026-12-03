# Motion Choreography Plan — Ningbo Keni Pipe Cleaning Technology Co., Ltd.

## External & Library Motion Candidates Evaluated (>= 2)
1. **`original-hero-motion` + `original-energy-hero`** (`anli_library`): Staggered transform/opacity entrance on above-the-fold headline, spec strip, and CTA controls; zero CLS; honors `prefers-reduced-motion: reduce`.
2. **`original-counter-motion` + `original-cards-motion`** (`anli_library`): Deterministic IntersectionObserver-triggered numeric count-up (`2014`, `600`, `15`, `98%`) and staggered 4-card product reveal with `threshold: 0.12`.
3. **`original-why-us-bento` + `original-hover-motion` + `original-certificate-motion` + `original-grouped-faq`** (`anli_library`): Interactive engineering process Bento tabs/cards, tactile card hover elevation, interactive 7-card certificate rail & drawer, and accessible grouped FAQ accordion.

## Four Scene Choreography Plan (VIS-MOTION-NO-PREMATURE-COMPLETION Compliant)
1. **Scene 1 — Above-the-Fold Hero Carousel (`sec-hero`)**: Subtle cross-dissolve & horizontal slide transition (`550ms cubic-bezier(0.22,1,0.36,1)`) with manual Prev/Next/Dot/Pause controls, immediately painted at `t=0`.
2. **Scene 2 — Engineering KPI Counter Strip (`sec-kpi-strip`)**: IntersectionObserver-gated count-up (`900ms` ease-out) that triggers ONLY when scrolled into view; fallback displays true figures without marking unvisited sections prematurely revealed.
3. **Scene 3 — Why-Us Engineering Bento & Catalog Hover (`sec-why-us-bento`, `sec-featured-systems`)**: GPU-composited hover border highlight & subtle card lift (`translateY(-4px)`) + staggered card viewport reveal as user scrolls to grid.
4. **Scene 4 — Compliance Rail, Facility Chapters & Grouped FAQ (`sec-certifications`, `sec-facility-gallery`, `sec-grouped-faq`)**: Independent per-section viewport observer reveal (`data-state="hidden" -> "shown"` ONLY on real intersection; NO 15-second global reveal timer) + smooth height accordion & certificate modal inspect.

## Viewport & Accessibility Readiness
- Desktop (`1440px`): Continuous GPU transforms, zero horizontal overflow, pause control on Hero slider.
- Mobile (`390px`): Reduced translation distance (`<= 12px`), touch-friendly tap targets (`>= 44px`), zero horizontal scroll.
- Reduced Motion (`prefers-reduced-motion: reduce`): All animated keyframes & transitions bypassed immediately; final states visible at `opacity: 1; transform: none`.
