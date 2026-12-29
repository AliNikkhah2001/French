# Design system — Liquid Glass

Owner direction (29 Dec 2026): minimal Apple Liquid Glass, ROAM-like. This replaces the earlier “Parisian café / chunky 3D buttons” idea.

## Principles

- Dark, content-first surfaces. Light mode stays available and WCAG AA.
- Full-bleed hero and unit cards with bold type. Generous spacing.
- **Liquid Glass only on the functional layer:** tab bar, toolbar, chips, sheets, round buttons. Content cards stay solid.
- iPhone Safari / Home Screen: `backdrop-filter: url(#…)` refraction is Chromium-only. The fallback is blur + saturate + a specular top highlight + an inner rim.
- `prefers-reduced-motion` and `prefers-reduced-transparency` are respected.
- Limit live glass layers (tab bar, header, one sheet, segment chips) so scrolling stays smooth.

## Tokens

`assets/ui/tokens.css` sets background, ink, glass fills and radii. `assets/course/course.css` still owns status colours (`--lpf-green`, `--lpf-gold`, …).

## Navigation

Five tabs: **Accueil**, **Pratique**, **Reels**, **Mots**, **Moi**.

| Tab | Holds | Old hashes |
|---|---|---|
| Accueil | Path, daily goal, unit rail | `#parcours`, `#apprendre`, `#accueil` |
| Pratique | Défis, Écouter, Lire | `#defis`, `#ecouter`, `#lire`, `#pratique` |
| Reels | Placeholder until Step 7 | `#reels` |
| Mots | Dictionary and deck | `#mots` |
| Moi | Progrès, Classe, Réglages | `#progres`, `#classe`, `#moi` |

Apprendre stays reachable from each unit card.

## Components

- Floating glass pill tab bar with a raised active pill.
- White Play pill on the Accueil hero.
- Glass round settings button and glass bottom sheet for Réglages.
- Path nodes as 3D coins: gold when done, pulsing green when current, grey when locked.

## Files

- `assets/ui/tokens.css`
- `assets/ui/glass.css`
- `assets/ui/components.css`
