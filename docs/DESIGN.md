# Design System

## 1. Design philosophy

The design language of NutriZerno is grounded in a modern wellness aesthetic: clean, soft, trustworthy, and product-focused. The design emphasizes natural health cues, premium nutrition positioning, and calm, feminine wellness branding. The interface is intentionally minimal yet high-end, with generous spacing, rounded shapes, and soft emerald tones.

The project uses strong emphasis on:

- natural and organic color usage;
- editorial typography on key headings;
- polished card layouts for products and plans;
- mobile-first content readability;
- soft, non-aggressive interaction states.

## 2. Visual style

The design system is defined in [style.css](./style.css) using CSS custom properties.

### Core palette

| Token | HEX | Usage |
|---|---|---|
| `--green` | `#2d6a4f` | primary brand green |
| `--green-light` | `#52b788` | accent and emphasis |
| `--green-pale` | `#d8f3dc` | soft backgrounds, pills, highlight cards |
| `--cream` | `#faf7f2` | main page background |
| `--dark` | `#1a2e1f` | dark text and headings |
| `--text` | `#2c3e30` | standard body text |
| `--muted` | `#6b7f6e` | secondary text |
| `--white` | `#ffffff` | high-contrast surfaces |
| `--border` | `rgba(45, 106, 79, 0.15)` | border lines |

Additional accent color used in the hero background:

- `#b7e4c7` at low opacity for soft circular highlight effects.

## 3. Typography

The project uses two Google Fonts:

- `Cormorant Garamond` for premium editorial headings;
- `DM Sans` for body text, UI labels, product text, and navigation.

### Heading style

From [style.css](./style.css):

- hero title: `font-family: 'Cormorant Garamond', serif`
- large section headings: `font-family: 'Cormorant Garamond', serif`
- brand heading emphasis uses `font-weight: 600`
- italic emphasis is used for highlighted phrases (`em`)

### Body style

- body font: `font-family: 'DM Sans', sans-serif`
- base body size: `16px`
- line-height: `1.6`

## 4. Type scale and weights

The site uses a compact but premium scale:

- hero headline: `clamp(48px, 8vw, 88px)`
- section titles: `clamp(34px, 4vw, 46px)`
- product titles: `clamp(26px, 3vw, 36px)`
- labels and pills: approximately `13px` to `14px`
- body text: `16px`
- supporting text and metadata: often `13px` to `15px`

Font weights in use include:

- `300` for light UI text
- `400` for standard body text
- `500` for navigation and small labels
- `600` for headings and emphasis
- `700` for price emphasis and important UI text

## 5. Layout system

The site uses a clean top-level layout with a sticky navigation header and content sections separated by padding and whitespace.

### General structure

- body background: `var(--cream)`
- content blocks use generous horizontal padding (`5%` on large screens)
- cards use soft elevation and rounded corners
- major sections are divided by clear vertical spacing

### Border radius and shadows

The implemented design uses:

- alert/pill radius: `50px`
- card radius: `16px` to `24px`
- modal radius: `22px`
- box shadows: subtle green-toned overlays such as `0 18px 40px rgba(17, 45, 26, 0.08)` and `0 24px 40px rgba(29, 63, 39, 0.05)`

## 6. Spacing system

The CSS patterns suggest a consistent spacing approach based on multiples of 4px and 8px:

- small gaps: `8px`, `12px`, `14px`
- medium spacing: `16px`, `18px`, `24px`, `32px`
- large spacing: `40px`, `48px`, `60px`

This structure is used across cards, forms, nav gaps, and section padding.

## 7. Responsive breakpoints

The stylesheet includes responsive rules for:

- mobile: `max-width: 768px`
- tablet: `min-width: 769px` and `max-width: 1024px`
- desktop: above `1025px`

The site is mobile-first and uses hamburger menu behavior on small screens, with the navigation collapsing to a stacked layout.

## 8. Navigation and header

The header is sticky and visually quiet, using:

- translucent cream background;
- green border on the bottom;
- compact pill-like CTA buttons and contact buttons;
- cart icon with live count badge.

The navigation includes:

- Home
- About
- Products
- E-Planner
- Diet Plans
- Story
- Contact

Buttons are rendered with rounded pill shapes and green or dark green backgrounds.

## 9. Buttons and forms

### Buttons

The design uses two main button tones:

- primary action: solid green fill (`var(--green)`) with white text;
- secondary action: white/transparent fill with green border.

Common button patterns include:

- `btn-primary`
- `btn-outline`
- `nav-consultation`
- `buy-btn`
- `submit-btn`

### Forms

Forms use:

- white or cream inputs with subtle border colors;
- rounded input fields;
- emphasized labels;
- validation-driven error alerts and success messages;
- compact stacked rows on mobile.

## 10. Cards and containers

Cards are a core design element in the project:

- product cards use a large image area and soft green badge;
- pricing cards for diet plans have clear segmentation;
- benefit cards use icons and concise body copy;
- review cards are white and bordered with rounded corners;
- modals are centered over the page with dark overlay backgrounds.

## 11. Icons and image usage

The site makes use of:

- SVG icons inline in the HTML for product interactions, support links, and UI features;
- branded logo and product photography in the [images](./images) directory;
- large full-width hero visuals and campaign banners;
- soft-lifestyle imagery to communicate wellness and trust.

## 12. Interactions and states

Interactive states are subtle and consistent:

- navigation links change color on hover to `var(--green)`;
- buttons brighten or shift background on hover;
- product cards and cards have soft hover treatment through style rules in [style.css](./style.css);
- cart badge displays only when quantity is present;
- success messages appear after submission flows.

## 13. Mobile, tablet, and desktop behavior

### Mobile

- compact sticky header
- collapsed navigation menu via hamburger button
- stacked product layouts and contact blocks
- reduced-size hero text and tighter spacing

### Tablet

- more balanced multi-column arrangements
- wider product grids and plan layouts
- still comfortable text proportions for browsing

### Desktop

- wide hero alignment and strong editorial spacing
- multi-column product, plan, and about sections
- larger images and more spacious card layouts

## 14. Overall design assessment

The actual design system is clean, elevated, and health-oriented. It reflects a premium wellness brand using a restrained palette and polished editorial typography. The site is designed to feel trustworthy and modern, while staying aligned with a feminine wellness and natural nutrition positioning.
