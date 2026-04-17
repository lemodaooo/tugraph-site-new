# TuGraph Web Design Guidelines

This document summarizes the visual system currently implemented in the site and can be used as the working guideline for future modules and page updates.

## 1. Design Principles

1. Dark, premium, technical.
   Use a near-black base with low-alpha glass surfaces, subtle borders, and selective blue accents.

2. Glassmorphism, but restrained.
   Surfaces should feel layered and modern through blur, transparency, and hairline borders, without becoming noisy.

3. Large headline, compact supporting copy.
   Hero and section titles carry most of the visual weight; body text stays restrained and readable.

4. Rounded, soft geometry.
   Main shells use larger radii, while cards use medium radii and buttons/badges use full pill radii.

5. Motion is supportive, not dominant.
   Hover, fade, lift, and marquee motion should guide attention, not distract from content.

6. Consistent inner spacing.
   The system relies on predictable horizontal padding and card gutters. New modules should align to the same spacing rhythm.

## 2. Core Visual Language

### Page Shell

- Outer app shell uses a very light glass layer:
  - Background: `rgba(255, 255, 255, 0.003)`
  - Border: `1px solid rgba(255, 255, 255, 0.08)`
  - Blur: `backdrop-filter: blur(10px)`
  - Radius: `24px`

- Main horizontal margins:
  - Mobile: `mx-4`
  - Small: `sm:mx-6`
  - Medium: `md:mx-8`
  - Large: `lg:mx-12`
  - Extra large: `xl:mx-24`
  - 2XL: `2xl:mx-[160px]`

### Section Width and Rhythm

- Standard content width: `max-w-7xl`
- Standard horizontal padding inside sections: `px-4 sm:px-6 lg:px-8`
- Large section spacing: `py-16 sm:py-20 lg:py-24`
- Standard section title spacing:
  - Title bottom margin: `mb-6`
  - Section header block bottom margin: `mb-12` to `mb-16`

## 3. Design Tokens

### Colors

#### Base

- Page text: `#FFFFFF`
- Primary dark surface: `rgba(20, 20, 25, 0.6)`
- Dark button fill: `rgba(24, 24, 27, 0.9)`
- Muted body text: `rgb(161, 161, 170)` (`zinc-400`)
- Card border: `rgba(39, 39, 42, 0.5)`
- Elevated nav border: `rgba(255, 255, 255, 0.25)`
- Subtle white border: `rgba(255, 255, 255, 0.1)`

#### Accent Blue

- Accent blue: `rgb(59, 130, 246)`
- Blue badge background: `rgba(59, 130, 246, 0.1)`
- Blue badge border: `rgba(59, 130, 246, 0.2)`

#### Gradients

- Nav pill background:
  - `linear-gradient(90deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.01))`

- Card hover glow examples:
  - Blue: `radial-gradient(circle at top right, rgba(59,130,246,0.14), transparent 38%)`
  - Violet: `radial-gradient(circle at top right, rgba(168,85,247,0.16), transparent 42%)`

- Marquee card image overlay:
  - `linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 100%)`

### Radius

- App shell: `24px`
- Standard cards: `16px` (`rounded-2xl`)
- Buttons and badges: `9999px` / full pill
- Small icon badge block: `12px` to `16px` radius depending on component

### Blur

- App shell: `blur(10px)`
- Navigation pill: `blur(16px)`
- Glass cards: `blur(16px)`

### Borders

- Standard glass card border: `1px solid rgba(39, 39, 42, 0.5)`
- Primary dark pill button border: `1px solid rgba(255, 255, 255, 0.1)` when using hero-style primary
- Transparent secondary pill button border: `1px solid` muted zinc border

## 4. Typography

### Font Family

- Primary family across the site: `Inter, sans-serif`
- Visual direction: modern sans-serif only
- Avoid serif and italic decorative treatments unless a future page intentionally breaks system rules

### Type Scale

#### Hero H1

- Class pattern: `text-3xl sm:text-4xl md:text-5xl lg:text-[64px]`
- Implemented responsive behavior:
  - Small screens scale down
  - Desktop target: `64px`
- Current inspected size at active viewport: `48px`
- Line height: approximately `1.05`

#### Section H2

- Class pattern: `text-3xl sm:text-4xl md:text-5xl lg:text-[64px]`
- Use for major module headings such as `APPLICATION SCENARIOS`, `CHOOSE EDITION`, `QUICK START`
- White text, visually dominant, consistent with hero family

#### Card Title

- Overview card title size: `20px / 28px`
- This is now the reference size for medium-emphasis card titles
- Weight: `500`

#### Body Text

- Standard body: `16px`
- Hero/supporting paragraph line height: about `26px`
- Muted body color: `zinc-400`

#### Small Card Body

- Card list and supporting text: `14px`
- Line height: about `22.75px`
- Use for bullets, feature lists, compact card descriptions

#### Badge / Tag

- Size: `12px / 16px`
- Weight: `500`
- Accent blue foreground

## 5. Spacing System

The page mostly follows a Tailwind-like spacing rhythm with custom adjustments where needed.

### Common Spacing Values

- `4px`: fine adjustment for visual alignment
- `8px`: compact gaps and icon-text gaps
- `12px`: navigation group spacing, badge inner padding base
- `16px`: major radius and common vertical spacing
- `24px`: primary card padding and inner gutter
- `32px`: larger desktop card padding in selected modules
- `38px`: current vertical separation used above the `CHOOSE EDITION` buttons

### Layout Rules

- Default card padding: `24px`
- Buttons intended to align with card edges should respect card padding, usually `24px` left/right from the card outer edge
- Section content should lock to `max-w-7xl` and standard horizontal padding before adding custom offsets

## 6. Component Guidelines

### 6.1 Navigation Pill

Use for top-level route grouping or global navigation.

- Shape: pill
- Radius: full
- Border: white `0.25` alpha
- Background: low-contrast white gradient
- Blur: `16px`
- Inner padding: `4px`
- Item gap: `12px`
- Active item uses stronger contrast and glow treatment

Guideline:
- Keep labels short
- Use pill background only for the active item
- Avoid adding more than 4-5 top-level items without rebalancing width

### 6.2 Hero Badge / Tag

Reference: `Fastest Graph DB`

- Inline pill
- Padding: `6px 12px`
- Gap: `8px`
- Height: `30px`
- Font: `12px`, weight `500`
- Background: blue `10%`
- Border: blue `20%`
- Foreground: solid blue
- Optional pulse dot at left

Guideline:
- Use for short labels only
- Best for status, category, or emphasis
- Keep copy to one short phrase

### 6.3 Primary Button

Reference: hero `Community Edition`

- Height: `46px`
- Shape: full pill
- Padding: `12px 24px`
- Background: `rgba(24, 24, 27, 0.9)`
- Border: `1px solid rgba(255,255,255,0.1)`
- Text: white, `14px`, weight `500`

Guideline:
- Use for primary conversion action
- Keep one dominant primary action per area
- Prefer dark solid fill against glass cards

### 6.4 Secondary Button

Reference: hero/edition secondary button style

- Height: `44px` to `46px`
- Shape: full pill
- Transparent background
- Muted border
- White text

Guideline:
- Use as secondary action next to a primary
- Preserve same vertical rhythm as primary even if border creates small visual differences

### 6.5 Glass Card

Reference: `QUICK START`, `CHOOSE EDITION`, scenario cards

- Radius: `16px`
- Border: `1px solid rgba(39,39,42,0.5)`
- Background: `rgba(20,20,25,0.6)` or slightly darker variant
- Blur: optional `16px` for premium modules
- Padding: `24px`
- Hover: border brightens slightly

Guideline:
- Use for modular content blocks
- Maintain consistent internal padding
- Do not stack too many competing gradients inside one card

### 6.6 Scenario Card

Reference: `APPLICATION SCENARIOS`

- Fixed desktop size: `260 x 120`
- Radius: `16px`
- Border: muted zinc alpha
- Background image fills card
- Overlay gradient improves legibility
- Icon and label live above image

Guideline:
- Keep copy short
- Use high-contrast image crops
- Do not add extra label layers beyond icon and title unless needed

### 6.7 Feature / Edition Card

Reference: `CHOOSE EDITION`

- Card shell follows `QUICK START` card style
- Title centered at `20px / 28px`
- Tag centered below title using hero badge style
- Body list uses `14px` muted text
- CTA button stays inside card

Guideline:
- Use for plan comparison, edition comparison, or compact feature summaries
- Internal hierarchy:
  1. Title
  2. Tag
  3. Bullet list
  4. CTA pinned lower in card

## 7. Interaction Guidelines

### Motion

- Prefer subtle motion:
  - Fade in
  - Translate Y on reveal
  - Border brighten on hover
  - Gentle image scale on hover

- Typical timing:
  - Hover transitions: `300ms`
  - Entrance motion: around `0.6s`

### Hover Behavior

- Cards:
  - Border becomes slightly brighter
  - Optional glow layer can fade in

- Image cards:
  - Image may scale slightly on hover

- Buttons:
  - Keep interaction crisp and readable
  - Avoid excessive glow unless intentionally using the hero shimmer button

### Scroll and Reveal

- Section headings often enter with upward fade motion
- Marquee sections use continuous lateral motion and pause on hover

Guideline:
- Motion should reinforce hierarchy and discoverability
- Avoid combining strong hover scale, glow, blur, and shadow all at once

## 8. Layout and Composition Guidelines

### Grid Usage

- Main content uses centered containers with `max-w-7xl`
- Cards generally live in:
  - `md:grid-cols-3` for quick-link cards
  - `sm:grid-cols-2` for dual-card comparison
  - custom asymmetric grids for overview modules

### Alignment Rules

- Hero title and section title alignment can be centered or left depending on module role
- Supporting text usually aligns with the title block
- Buttons inside symmetric comparison cards can be centered
- Buttons inside text-led cards may align left if content is left-led

### Edge Discipline

- Respect outer container padding first
- Respect card padding second
- Avoid visually arbitrary left/right offsets unless compensating for a border or optical misalignment

## 9. Recommended Tokens for Reuse

Use these as the default source of truth when building future modules.

```md
Font / Family
- font-sans: Inter, sans-serif

Text
- text-display: 64 / 1.05
- text-section-title: 64 / 1.1
- text-card-title: 20 / 28 / 500
- text-body: 16 / 26
- text-body-sm: 14 / 22.75
- text-badge: 12 / 16 / 500

Colors
- color-bg-shell: rgba(255,255,255,0.003)
- color-surface-card: rgba(20,20,25,0.6)
- color-surface-button-dark: rgba(24,24,27,0.9)
- color-text-primary: #FFFFFF
- color-text-muted: rgb(161,161,170)
- color-border-card: rgba(39,39,42,0.5)
- color-border-subtle: rgba(255,255,255,0.1)
- color-accent-blue: rgb(59,130,246)
- color-accent-blue-bg: rgba(59,130,246,0.1)
- color-accent-blue-border: rgba(59,130,246,0.2)

Radius
- radius-shell: 24px
- radius-card: 16px
- radius-pill: 9999px

Blur
- blur-shell: 10px
- blur-glass: 16px

Spacing
- space-card: 24px
- space-gap-sm: 8px
- space-gap-md: 12px
- space-gap-lg: 24px
```

## 10. Do / Don't

### Do

- Reuse existing card shells before inventing new ones
- Keep the dark premium tone consistent
- Reuse the blue badge treatment for tags and status labels
- Use `20px` card titles for medium-priority cards
- Preserve `24px` card padding as the default card interior spacing

### Don't

- Introduce bright saturated colors outside the established blue accent without a strong reason
- Mix multiple font families
- Use sharp corners on new primary surfaces
- Overload cards with too many decorative layers
- Add large shadows that break the clean glass look

## 11. Suggested File Usage

This guideline is best used when creating:

- new homepage modules
- product comparison cards
- quick-link / quick-start cards
- feature explanation sections
- CTA blocks
- navigation and badge variations

When unsure, copy from an existing module in this order:

1. Hero button / badge
2. `QUICK START` card shell
3. `CHOOSE EDITION` comparison pattern
4. `APPLICATION SCENARIOS` image-card treatment
