# B.bags Design System

The application uses a restrained atelier design language: dark canvas, warm ivory
text, terracotta actions, antique gold accents, and editorial serif headings.

## Foundations

- Tokens live in `tokens.ts`.
- Global CSS variables and component classes live in `src/styles.css`.
- Reusable primitives are exported from `src/design-system`.

## Typography

- Heading: `Cormorant`, with `Playfair Display` as fallback.
- Body/UI: `Montserrat`, with `Outfit` as fallback.
- Use heading type for brand/editorial moments only; admin controls stay compact.

## Color Roles

- Canvas: deep charcoal for storefront and admin shell.
- Surface: layered warm-black panels.
- Brand: terracotta for primary actions and selected states.
- Gold: secondary attention, saving status, craft details.
- Burgundy/info/success/danger are reserved for status and swatches.

## Components

- `Button`: primary, secondary, ghost, danger, custom variants.
- `TextField`: labeled accessible input primitive.
- `Surface`: base, raised, and glass surfaces.
- `LoadingState`: shared application loading state.

## Rules

- Keep hover transitions at 150-300ms.
- Use visible `:focus-visible` states for keyboard navigation.
- Do not use emoji as icons.
- Prefer SVG icons when controls need iconography.
- Respect `prefers-reduced-motion`.
- Avoid nested card layouts; use surfaces for app chrome and cards for repeated items.
