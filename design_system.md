# Design system

Derived from a reference homepage: a blue and cream food-brand layout with condensed uppercase display type, solid color blocks, pill buttons with an offset shadow, a scrolling text strip, a tilted photo, and a press logo row.

Hex values were sampled from the reference image and rounded. Check them against the final brand assets before shipping.

---

## Principles

- Use solid color blocks. No gradients, no glass effects, no thin borders between sections.
- Let display type do the work. Headlines are big, tight and uppercase.
- Keep the palette small: blue, navy, cream, white, one dark text color.
- Add energy with a few moves only: the tilted photo, the vertical stacked words, the marquee, the offset button shadow.
- Body copy stays small and quiet so the headlines stand out.

---

## Color

### Core palette

| Token | Hex | Use |
|---|---|---|
| `color-primary` | `#1F5FBF` | Hero and section backgrounds, headings on cream, buttons |
| `color-primary-dark` | `#1A4E9E` | Oversized decorative words on navy |
| `color-maroon` | `#0E2A4F` | Dark feature panels |
| `color-shadow` | `#123A6E` | Offset shadow under blue buttons |
| `color-cream` | `#F4E8DB` | Page background, text on blue, light panels |
| `color-cream-shadow` | `#8FA6C4` | Offset shadow under cream buttons on blue |
| `color-white` | `#FFFFFF` | Marquee strip, press logo strip |
| `color-ink` | `#231F1C` | Body copy on cream or white |

### Pairings

| Background | Text | Accent |
|---|---|---|
| `color-primary` | `color-cream` | Cream button |
| `color-maroon` | `color-primary-dark` (display only) | Product image |
| `color-cream` | `color-primary` for headings, `color-ink` for body | Blue button |
| `color-white` | `color-primary` | Press logos in blue |

### Rules

- Never put body-size `color-primary` text on `color-maroon`. The contrast is too low. Only use it there for decorative words at 120px or larger.
- Cream on blue passes contrast for headlines and nav labels. For small body text on blue, use cream at 16px or larger and weight 500 or more.
- Do not add new hues. If a state needs a color (error, success), take it from the existing palette or tint it.

---

## Typography

### Families

| Role | Style | Suggested free fonts |
|---|---|---|
| Display | Condensed, heavy, uppercase grotesque | Anton, Bebas Neue, Oswald 700, League Gothic |
| UI labels | Same condensed face, smaller | Same as display |
| Body | Plain sans serif | Inter, Helvetica Neue, Arial |

Note: the reference's small button label is set in a serif. This reads as an accident. Use the body sans or the condensed face for buttons instead.

### Scale

| Token | Size (desktop) | Size (mobile) | Line height | Tracking | Case |
|---|---|---|---|---|---|
| `type-display-xl` | 88px | 52px | 0.95 | -0.01em | Upper |
| `type-display-l` | 64px | 40px | 1.0 | 0 | Upper |
| `type-display-deco` | 180px+ | 110px | 0.85 | -0.02em | Upper, rotated 90° |
| `type-subhead` | 22px | 18px | 1.1 | 0.01em | Upper |
| `type-nav` | 14px | 14px | 1 | 0.02em | Upper |
| `type-label` | 12px | 12px | 1 | 0.04em | Upper |
| `type-body` | 16px | 15px | 1.5 | 0 | Sentence |
| `type-button` | 15px | 15px | 1 | 0.02em | Upper |

### Rules

- Display headlines are always uppercase and break into 3 or 4 short lines.
- Keep headline measure narrow, about 10 to 14 characters per line.
- Body paragraphs max out at about 60 characters per line.
- One headline per section.

---

## Spacing

Base unit is 8px.

| Token | Value |
|---|---|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 16px |
| `space-4` | 24px |
| `space-5` | 32px |
| `space-6` | 48px |
| `space-7` | 64px |
| `space-8` | 96px |
| `space-9` | 128px |

- Section vertical padding: `space-8` desktop, `space-6` mobile.
- Gap between headline and body: `space-4`.
- Gap between body and button: `space-5`.

---

## Layout and grid

- Max content width: 1280px. Side padding: 48px desktop, 20px mobile.
- 12-column grid, 24px gutter.
- The page sits on `color-cream`. The main content is a rounded container (radius 16px) with a small cream margin around it, like a card on a table. Optional: drop this on mobile and go edge to edge.
- Sections are full-width color bands inside the container. They butt against each other with no gap.
- Split sections are 50/50 on desktop and stack on mobile, image first.

---

## Radius and elevation

| Token | Value | Use |
|---|---|---|
| `radius-container` | 16px | Page container |
| `radius-pill` | 999px | Buttons |
| `radius-photo` | 0 | Photos stay square-cornered |
| `shadow-offset` | `0 6px 0 0` + shadow color | Buttons only |

There are no blurred drop shadows. Elevation comes only from the hard offset shadow.

---

## Components

### Navigation bar

- Sits on `color-primary`, inside the hero band. No separate background.
- Left: logo mark, about 64px tall.
- Center: 4 to 6 links in `type-nav`, `color-cream`, spaced `space-4` apart.
- Right: cart icon with count, then a cream pill button.
- Mobile: logo left, cart and a menu icon right. Links move into a full-screen `color-primary` panel.

### Buttons

Pill shape with a hard offset shadow below.

| Variant | Background | Text | Shadow |
|---|---|---|---|
| Primary | `color-primary` | `color-cream` | `color-shadow` |
| Inverse (on blue) | `color-cream` | `color-primary` | `color-cream-shadow` |

- Padding: 14px 28px. Height: about 48px.
- Text: `type-button`.
- Hover: move the button down 2px and shrink the shadow to 4px.
- Active: move down 6px, shadow 0.
- Focus: 3px outline in `color-ink` with a 3px offset.

```css
.btn {
  border-radius: 999px;
  padding: 14px 28px;
  box-shadow: 0 6px 0 0 var(--btn-shadow);
  transition: transform .12s, box-shadow .12s;
}
.btn:hover  { transform: translateY(2px); box-shadow: 0 4px 0 0 var(--btn-shadow); }
.btn:active { transform: translateY(6px); box-shadow: 0 0 0 0 var(--btn-shadow); }
```

### Hero

- Background `color-primary`.
- Left 7 columns: `type-display-xl` headline in cream, then a `type-subhead` tagline below it.
- Right 5 columns: one photo, rotated about 4° clockwise, square corners, no frame.
- The photo may overlap the hero's bottom edge slightly.
- Mobile: headline first, photo below at about 3° rotation.

### Marquee strip

- Full-width band, `color-white`, about 40px tall.
- Repeating short phrases in `type-label` or `type-nav`, `color-primary`, uppercase.
- A small icon separates each phrase (the reference uses a flame emoji; swap for a brand icon).
- Scrolls left continuously, about 40px per second.
- Pause on hover. Stop entirely under `prefers-reduced-motion`.
- Duplicate the content once so the loop has no gap.

### Split feature

- Two equal halves.
- Left: `color-maroon` panel. A product image sits centered. Two oversized words in `type-display-deco`, `color-primary-dark`, are rotated 90° and placed on either side of the product, partly behind it.
- Right: `color-cream` panel. `type-display-l` headline in `color-primary`, a short paragraph in `type-body`, `color-ink`, then a primary button.
- Content on the right is vertically centered.
- Mobile: navy panel on top at a fixed height of about 480px, decorative words scaled down.

### Press logo strip

- `color-white` band.
- Small centered label at top ("Featured in") in `type-label`, `color-primary`.
- One row of 5 to 7 logos, all in `color-primary`, single color, evenly spaced.
- Logo height about 20 to 24px.
- Mobile: two rows, or a horizontal scroll.

### Location / CTA band

- Split layout like the feature section, reversed: `color-primary` text panel on the left, full-bleed photo on the right.
- Headline in cream, `type-display-l` or `type-display-xl`.

### Footer

Not shown in the reference. Suggested: `color-maroon` background, cream text, `type-nav` link columns, logo at the top left.

---

## Imagery

- Real, warm, slightly candid photos of food and people. Natural daylight.
- Product shots are cut out with no background and placed on a flat color.
- Photos have square corners. Rotate at most one photo per screen, between 3° and 5°.
- No filters that shift the palette toward cool or grey tones.

## Iconography

- Few icons. Line style, 1.5 to 2px stroke, in the same color as nearby text.
- The marquee separator is the only decorative icon.

---

## Motion

- Marquee scroll is the only always-on motion.
- Buttons use the press-down effect described above.
- Optional: the tilted hero photo can straighten by 1° on hover.
- Respect `prefers-reduced-motion`: no marquee scroll, no transforms.

---

## CSS tokens

```css
:root {
  /* color */
  --color-primary: #1F5FBF;
  --color-primary-dark: #1A4E9E;
  --color-maroon: #0E2A4F;
  --color-shadow: #123A6E;
  --color-cream: #F4E8DB;
  --color-cream-shadow: #8FA6C4;
  --color-white: #FFFFFF;
  --color-ink: #231F1C;

  /* type */
  --font-display: "Anton", "Bebas Neue", Impact, sans-serif;
  --font-body: "Inter", "Helvetica Neue", Arial, sans-serif;

  /* spacing */
  --space-1: 4px;  --space-2: 8px;  --space-3: 16px;
  --space-4: 24px; --space-5: 32px; --space-6: 48px;
  --space-7: 64px; --space-8: 96px; --space-9: 128px;

  /* shape */
  --radius-container: 16px;
  --radius-pill: 999px;
}
```

---

## Usage rules

- One blue-background section in a row at most. Alternate blue, white, cream and navy.
- One primary button per section.
- Keep body copy to two or three sentences per section.
- Do not mix in a second display font.
- Do not add rounded corners to photos or cards inside sections.
- Do not use blurred shadows, gradients or outlines on buttons.
- Every image needs alt text. Decorative rotated words get `aria-hidden="true"`, and the real heading stays in the HTML.
