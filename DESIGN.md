# Design Brief: Gaming Zone India

## Tone & Direction
Bold, futuristic gaming marketplace with electric energy tempered by premium trust signals. Dark-first aesthetic with neon cyan accents and gold verification elements for confidence and security.

## Color Palette
| Role | OKLCH | Usage |
| --- | --- | --- |
| Primary | `0.35 0.15 265` (deep blue) | Gaming authority, primary actions |
| Accent | `0.65 0.22 200` (electric cyan) | High-energy CTAs, neon pops, hover states |
| Success | `0.72 0.18 70` (gold) | Verified seller badges, trust signals |
| Destructive | `0.65 0.23 15` (neon red) | Urgent actions, cancel states |
| Background | `0.12 0 0` (dark navy-black) | Canvas, immersive dark environment |
| Card | `0.18 0 0` (elevated dark navy) | Surface elevation, content containers |
| Foreground | `0.92 0 0` (light gray) | Text, high contrast readability |
| Border | `0.28 0 0` (subtle dark gray) | Subtle division, card edges |

## Typography
| Type | Font | Usage |
| --- | --- | --- |
| Display | General Sans | Headlines, section titles, premium confidence |
| Body | DM Sans | Content, UI labels, readable at all sizes |
| Mono | Geist Mono | Code, prices, technical data |

## Structural Zones
| Zone | Treatment | Purpose |
| --- | --- | --- |
| Header/Nav | Dark card `bg-card` with cyan bottom border accent | Navigation authority with energy line |
| Hero | Dark `bg-background` with subtle gradient overlay; cyan CTA buttons | Immersive entry, trust emphasis |
| Cards | `bg-card` with fine `border-border`, `rounded-lg` | Listing containers, featured deals |
| Badges | Gold background, cyan accent border, `rounded-full` | Verified seller, escrow protection |
| Footer | `bg-card` with top border, gold accent links | Grounded, trustworthy closure |

## Component Patterns
- **Buttons**: Primary (blue background, white text, `rounded-full`), Accent (cyan with subtle glow, max energy)
- **Badges**: Verified sellers in gold with cyan inset glow; escrow protection in cyan
- **Cards**: Elevated with fine border, smooth shadow on hover; image-heavy for gaming accounts
- **Listing Items**: Game rank/tier badges in primary blue; price in gold; seller name and rating on card
- **CTAs**: All accent cyan buttons with glow effect on hover; "Buy Now", "Verify Account" primary actions

## Motion & Interaction
- **Transitions**: Smooth 0.3s cubic-bezier for all interactive states
- **Hover**: Card shadow lift, button glow intensify, text color brightness
- **Pulse Glow**: Verified badges pulse gently (pulse-glow animation)
- **Float**: Featured deals float subtly on entry (float animation)
- **Constraints**: Glow effects limited to accent color only; no bounce animations; reserved motion for trust signals

## Differentiation & Signature Detail
Electric cyan neon accents paired with gold trust signals on deep dark canvas. Verified seller badges feature gold background with cyan inset glow — combining energy and confidence. Hover states intensify glow without animation distraction. High contrast text on dark ensures reading confidence.

## Constraints
- Dark mode primary; light mode fallback for accessibility
- Maximum 3 accent colors in view (cyan, gold, red) to avoid visual chaos
- No gradients on body text; gradient accents reserved for hero/CTA emphasis only
- Glow effects use OKLCH values only, no raw hex or rgba outside utilities
- Typography hierarchy: display (bold, 32–48px), body (regular, 14–16px), mono (code, 12–14px)
- Spacing: 4px increments (4, 8, 12, 16, 24, 32, 48 px) for rhythmic consistency
