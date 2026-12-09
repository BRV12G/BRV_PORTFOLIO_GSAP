# UI design notes

## Direction

## Implementation rules

- Treat this document as the source of truth for all UI work. Read it before changing page styling or motion.
- Use Tailwind utility classes for component layout, spacing, typography, color, responsive behavior, and interaction states. Keep `globals.css` for theme token definitions, Tailwind theme wiring, and genuinely shared base styles; do not add page-specific component styling there.
- Use the project's installed libraries and plugins for their intended work. Use GSAP and `@gsap/react` for animation; do not add another animation library without an explicit request.
- Use only the approved font pairing below: Playfair Display for headings and Lato for body and interface text. Keep the configured weights.
- Use the palette tokens below (`rose`, `rose-soft`, `blue`, `slate`, `navy`, `blush-ivory`) instead of introducing unapproved colors. Keep light/dark theme behavior aligned with these tokens.
- Before finishing a UI change, review the diff to ensure shared styles and unrelated pages were not removed or changed, then run the available lint/build checks when possible.

- Warm, approachable palette with soft pastel tones.
- Keep the rose and blue accents muted; avoid neon colors.
- Use rose as the lead accent, with an approximate 60/40 rose-to-blue emphasis.
- Use both warm ivory-led and pale-blue-led light pages, split about evenly across the site.
- Include a dark mode based on deep navy, with rose and blue accents.

## Palette roles

| Role | Color |
| --- | --- |
| Primary accent | Dusty rose `#C38EB4` |
| Rose tint | Pale pink `#E1CBD7` |
| Secondary accent | Dusty blue `#86A8CF` |
| Dark-mode surface | Slate blue `#26425A` |
| Dark-mode base | Deep navy `#0E1F2F` |
| Light neutral | Blush ivory `#E9D7D1` |

The dark-mode base is sampled from the bottom navy swatch in the provided reference image. Blush ivory is a complementary page background chosen to sit comfortably beside the reference's pale pink and blue; it is not a swatch in the image.

## Later implementation notes

- Define the palette as reusable design tokens/CSS variables for light and dark themes.
- Check text and interactive-state contrast when implementing the themes.
- Use the approved palette consistently for typography, surfaces, controls, and animation accents.

## Typography

### Reference rules

- **Hierarchy:** Make headings clearly larger or heavier than body text.
- **Pairing:** Use one or two typefaces; use weight and size for variety.
- **Readability:** Keep body line height around 1.4 to 1.6 and line length around 45 to 75 characters where practical.
- **Spacing:** Leave enough whitespace; tighten letter spacing on large headlines.
- **Alignment:** Align text consistently with its section and related content.
- **Contrast:** Keep text readable against its background.
- **Consistency:** Use styles consistently. Reserve all caps for short labels.
- **Purpose:** Choose type that supports the content's tone and remains easy to read.

### Chosen font pairing

- Headings: **Playfair Display**
- Body: **Lato**
- Both are available on [Google Fonts](https://fonts.google.com/specimen/Playfair+Display) and [Google Fonts](https://fonts.google.com/specimen/Lato).
- This is the chosen pairing for the portfolio.
- Use Playfair Display for headings and Lato for body and interface text, including navigation, buttons, and labels.
- Load Playfair Display weights 400 and 600; load Lato weights 400 and 700. Lato 600 is unavailable in the Next.js Google font loader, so use 700 for bold emphasis.

## Navigation

- Use a simple horizontal header inspired by the provided navigation reference, styled with the approved palette.
- Show the active page name; show icons for inactive items, with labels on hover or keyboard focus.
- Add a second, animated card and circle navigation area on the homepage, inspired by the provided layout references, linking to the portfolio pages.
- Keep About and Contact as homepage sections. Include a short homepage introduction and a Resume download button.

## Theme behavior

- Start in light mode on every visit.
- Provide a manual light/dark toggle.
- Do not persist the visitor's theme choice between visits.

## Motion direction

- Aim for a 50/50 balance between smooth, polished motion and playful moments.
- Apply this direction as we decide cursor behavior, scroll effects, and transitions.

## Name intro

- Show **Bhairavi Gawas** alone on a full-screen blush-ivory background.
- Use Playfair Display for the name.
- Bring letters in one by one. Each cycles through rose, pale pink, dusty blue, slate, and deep navy, then stays navy.
- Start the next letter as the previous letter begins its second color, pale pink.
- Use deep navy as the palette-only black-like final color.
- After the name finishes, reveal “Software Developer” below it with a gentle fade-up.
- Stagger in nine larger, unbacked line icons—laptop, headphones, microchip, smartphone, code, mouse, lightbulb, keyboard, and coffee—at scattered positions around the name. Color their strokes with the approved palette and keep them visible until the circle transition starts. Then fade in four wide horizontal strokes in rose, pale pink, dusty blue, and slate.
- Keep the completed intro visible for 1.1 seconds, then expand circles in all six palette colors from scattered points until they cover the page. Crossfade the circles into a full-screen blush-ivory radial gradient with rose and dusty-blue blends around the BRV mark. Show the mark at center with a 1.6-second coin flip, then fade the gradient away to reveal the home page.
- Reuse the circle cover, radial-gradient BRV flip, and gradient dissolve for internal route changes.
- Respect the visitor's reduced-motion preference.
