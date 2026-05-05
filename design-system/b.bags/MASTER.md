# B.bags Design System Master

> When building a specific page, first check `design-system/b.bags/pages/[page-name].md`.
> If that file exists, its rules override this Master file. Otherwise, follow this file.

**Project:** B.bags  
**Category:** Luxury handmade e-commerce + catalog admin  
**Direction:** Atelier Liquid: editorial fashion, slow craft, warm dark surfaces, restrained glass effects.

## Principles

- Product imagery carries the page. UI should frame, not compete.
- The storefront may feel editorial and immersive; admin must stay compact and operational.
- Use surfaces for app chrome and repeated records. Avoid cards nested inside cards.
- Actions use terracotta. Gold is a secondary highlight, not a primary button color.
- All forms require visible labels, clear focus states, and keyboard-friendly controls.

## Tokens

| Role | Value | CSS variable |
| --- | --- | --- |
| Canvas | `#0F0F0D` | `--ds-color-canvas` |
| Surface | `#181714` | `--ds-color-surface` |
| Raised surface | `#1F1B17` | `--ds-color-surface-raised` |
| Border | `#2E2822` | `--ds-color-border` |
| Text | `#EDE8DC` | `--ds-color-text` |
| Soft text | `#BFB9AD` | `--ds-color-text-soft` |
| Muted text | `#8A8478` | `--ds-color-text-muted` |
| Brand action | `#C0501F` | `--ds-color-brand` |
| Brand hover | `#D7602A` | `--ds-color-brand-hover` |
| Antique gold | `#C8A84B` | `--ds-color-gold` |
| Burgundy | `#6C2A38` | `--ds-color-burgundy` |

## Typography

- Heading: `Cormorant`, fallback `Playfair Display`, `Georgia`, serif.
- Body/UI: `Montserrat`, fallback `Outfit`, system sans-serif.
- Use heading font for brand, hero, section titles, and editorial quotes.
- Use body font for admin controls, product metadata, forms, buttons, and navigation.

## Component Standards

### Buttons

- Primary: terracotta fill, white text.
- Secondary: transparent with terracotta border.
- Ghost: raised dark surface with soft text.
- Danger: muted red surface and red border.
- Border radius: `6px`.
- Transition: `150-220ms`.
- No layout-shifting hover transforms.
- Always show a visible `:focus-visible` ring.

### Fields

- Every input must have an associated label.
- Use dark raised surface, visible border, terracotta focus ring.
- Placeholder text supplements the label; it must not be the only label.

### Surfaces

- Base surfaces use `#181714` with `#2E2822` border.
- Raised surfaces add shadow only when they need separation.
- Glass surfaces are allowed for overlays and nav only, using blur and sufficient opacity.

## Application Boundaries

- Storefront copy lives in `frontend/src/i18n/shop/*.json`.
- Public catalog reads use `frontend/src/api/publicCatalogApi.ts`.
- Admin product management uses `frontend/src/api/adminCatalogApi.ts`.
- Shared design primitives live in `frontend/src/design-system`.

## Accessibility

- Respect `prefers-reduced-motion`.
- Maintain readable contrast for body text.
- Use SVG icons, not emoji icons.
- Do not remove outlines without an equivalent focus ring.
- All clickable controls must show `cursor: pointer`.

## Anti-Patterns

- No playful palettes or decorative emoji.
- No one-note palettes dominated by one hue.
- No marketing-style cards inside cards for admin workflows.
- No hover states that move layout or resize controls.
