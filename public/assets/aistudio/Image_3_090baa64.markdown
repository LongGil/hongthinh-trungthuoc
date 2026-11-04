---
name: Atelier Romance
colors:
  surface: '#fbf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#fbf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ef'
  surface-container: '#efeeea'
  surface-container-high: '#eae8e4'
  surface-container-highest: '#e4e2de'
  on-surface: '#1b1c1a'
  on-surface-variant: '#4d4635'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f0ed'
  outline: '#7f7663'
  outline-variant: '#d0c5af'
  surface-tint: '#735c00'
  primary: '#735c00'
  on-primary: '#ffffff'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#e9c349'
  secondary: '#72585a'
  on-secondary: '#ffffff'
  secondary-container: '#fbd7da'
  on-secondary-container: '#775c5e'
  tertiary: '#6b5a5d'
  on-tertiary: '#ffffff'
  tertiary-container: '#c3aeb1'
  on-tertiary-container: '#514144'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#fedadd'
  secondary-fixed-dim: '#e1bec1'
  on-secondary-fixed: '#2a1619'
  on-secondary-fixed-variant: '#594043'
  tertiary-fixed: '#f4dde0'
  tertiary-fixed-dim: '#d7c1c5'
  on-tertiary-fixed: '#25181b'
  on-tertiary-fixed-variant: '#524346'
  background: '#fbf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e4e2de'
typography:
  display-hero:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 56px
    letterSpacing: -0.01em
  display-hero-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: 0em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '400'
    lineHeight: 36px
    letterSpacing: 0em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 26px
    fontWeight: '400'
    lineHeight: 34px
    letterSpacing: 0.01em
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0.02em
  title-italic:
    fontFamily: Playfair Display
    fontSize: 22px
    fontWeight: '400'
    lineHeight: 30px
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0.01em
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.18em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-tablet: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-tablet: 2.5rem
  margin-desktop: 4rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.75rem
  space-xl: 3rem
---

## Brand & Style

This design system translates the intimate tactile splendor of bespoke fine-art wedding stationery into a fluid digital experience. Rooted in high-end editorial layouts and timeless romanticism, it combines the restraint of haute couture editorial print with the expressive warmth of wedding celebrations.

### Emotional Atmosphere
- **Reverence & Intimacy:** The interface evokes the quiet luxury of thick 600gsm cotton rag paper, letterpress indents, and hand-torn deckle edges.
- **Poetic Elegance:** Architectural curves, romantic arches, and gossamer-fine golden linework guide the reader without sensory overload.
- **Effortless Clarity:** Despite its ceremonial tone, guest interactions (RSVP flows, registry browsing, event timelines) remain seamless, intuitive, and modern.

### Design Style & Influences
- **Editorial Bespoke:** Asymmetrical editorial whitespace, generous leading, classical typographic hierarchies, and delicate framing devices.
- **Tactile Paper Luxury:** Cream-toned paper textures, subtle warm light diffusion, and accents evoking metallic foil stamping without skeuomorphic excess.

## Colors

The palette reproduces the tactile materials of custom stationery: warm vellum, sunlit champagne leaf, blush silk ribbon, and rich calligraphic ink.

### Palette Architecture
- **Canvas (`#FFFDF9`):** A warm, unbleached cotton-rag cream serving as the primary background across all surfaces. Never use pure `#FFFFFF`.
- **Primary / Foil Accent (`#D4AF37`):** Champagne gold used for hairline borders, foil accents, monograms, interactive state highlights, and ceremonial motifs.
- **Secondary / Romantic Accent (`#E8C5C8`):** Dusty rose silk used for pill tags, decorative floral washes, badge surfaces, and active selection fills.
- **Tertiary / Ink (`#4A3B3E`):** Deep warm espresso ink used for all primary body text, headlines, and critical iconography. Replaces stark digital black with soft, vintage depth.
- **Supporting Neutral Tint (`#F7F2EA`):** A slightly deeper alabaster cream used for nested cards, interactive troughs, and calendar containers.

### Contrast & State Rules
- Ensure tertiary espresso text sits directly on warm cream backgrounds for WCAG AA compliance.
- Interactive controls highlighted with champagne gold must pair with deep espresso text rather than white to retain contrast and legibility.

## Typography

The typographical voice balances romantic, literary drama with modern structural lucidity.

### Font Roles
- **Display & Headlines (Playfair Display):** Conveys the grandeur of classic serif lettering. Used for couple names, event monograms, section titles, and dates. Italicized weights are preferred for connective phrasing ("and", "invite you to celebrate", "reception to follow").
- **Body & Labels (Plus Jakarta Sans):** Modern, geometric, and clear, offering optimal legibility for event details, addresses, dietary input fields, and mobile forms.

### Typographic Treatments
- **All-Caps Tracking:** Subheadings, dates, and navigation links use `label-caps` with wide letter spacing (`0.18em`) to mirror luxury editorial mastheads.
- **Editorial Numerals:** Dates and times set in Playfair Display convey artisanal precision.

## Layout & Spacing

Layouts are treated as sequences of tactile stationery cards rather than continuous corporate feeds. The composition embraces generous vertical pacing to simulate opening an envelope and reading a series of printed enclosures.

### Layout Model
- **Mobile First Focus:** Single-column layout (max-width `480px` centered) resembling a folded card or invitation envelope.
- **Desktop Adaptation:** Multi-card horizontal suites or centered single-column invitations (max-width `720px` for text sections, max-width `1080px` for multi-card event suites) with wide atmospheric cream margins.

### Vertical Rhythm
- Generous empty vertical space (`space-xl`) between narrative modules (e.g., Hero Announcement to Schedule, Schedule to RSVP) provides breathing room and ceremonial reverence.
- Micro-spacing (`space-xs`, `space-sm`) is strictly preserved for tight alignments between metadata pairs (e.g., Time / Venue).

## Elevation & Depth

Rather than synthetic multi-tier drop shadows, depth is communicated through the tactile layering of fine paper stock and delicate metal foiling.

### Techniques
- **Paper Sheet Stacking:** Surface distinction relies on subtle tone shifts (`#FFFDF9` over `#F7F2EA`) accompanied by gossamer-thin champagne borders (`1px solid #D4AF3740`).
- **Gilded Halos:** Modals and floating action panels use an ultra-diffused, warm ambient glow (`box-shadow: 0 16px 36px -8px rgba(74, 59, 62, 0.08), 0 2px 8px rgba(212, 175, 55, 0.12)`).
- **Arch Insets & Cutouts:** Primary feature cards utilize curved cathedral arches at the top, layered with double hairlines (an outer 1px gold line spaced 4px apart from an inner 1px blush line).

## Shapes

The design system incorporates geometric elegance and classical architectural forms.

### Architectural Motifs
- **Cathedral Arches:** Hero invitation cards and featured imagery employ top-curved arched envelopes (`border-radius: 999px 999px 0.5rem 0.5rem`).
- **Standard UI Contours:** Interactive components like inputs and content cards adhere to subtle 0.5rem roundedness (`roundedness: 2`), reflecting high-grade die-cut paper.
- **Pills for Ephemera:** Badges, dress code chips, and date stamps use full pill rounding (`9999px`) to simulate wax seal tags or ribbon loops.

## Components

### Buttons & Interactive Links
- **Primary Ceremonial Button:** Background in deep espresso (`#4A3B3E`), text in warm cream (`#FFFDF9`), framed with a subtle champagne gold inner or outer hairline border (`#D4AF37`). High-letter-spaced uppercase text (`label-caps`). Height: 48px to allow easy touch access.
- **Secondary Ghost Button:** Transparent background, `1px solid #D4AF37`, text in `#4A3B3E`. Hover state triggers a wash of dusty rose (`#E8C5C830`).
- **RSVP Quick Action:** Floating bottom action bar encased in translucent cream glass (`rgba(255, 253, 249, 0.92)`) with a top gold hairline.

### Input Fields & Selectors
- **Text Inputs:** Single bottom underline (`1px solid #D4AF3780`) or clean bordered enclosure on unbleached surface (`#F7F2EA`). Text in `#4A3B3E`. Focus state sharpens the gold border to `#D4AF37` with no heavy outline rings.
- **Checkboxes & Radios:** Circular custom rings framed in champagne gold (`1.5px solid #D4AF37`). Active states display a centered dusty rose dot (`#E8C5C8`) or gold checkmark.

### Cards & Enclosures
- **Invitation Suite Card:** Arched or pillared header frame. Outer border in `1px solid #D4AF3750` with an inset secondary hairline border creating an authentic stationery framing mat.
- **Timeline & Schedule Cards:** Connected by a continuous vertical hairline in `#D4AF37` punctuated by botanical or circular gold leaf nodes.

### Chips & Badges
- **Status & Dress Code Badges:** Background in soft dusty rose (`#E8C5C840`), text in deep espresso (`#4A3B3E`), bordered with a fine hairline (`#D4AF3760`).

### Botanical & Gilded Dividers
- Modular decorative rules featuring a delicate center diamond, monogram circle, or laurel branch icon flanked by tapered champagne horizontal lines.