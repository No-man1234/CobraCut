---
name: Aggressive Precision
colors:
  surface: '#fafaf5'
  surface-dim: '#dadad5'
  surface-bright: '#fafaf5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4ef'
  surface-container: '#eeeee9'
  surface-container-high: '#e8e8e3'
  surface-container-highest: '#e3e3de'
  on-surface: '#1a1c19'
  on-surface-variant: '#5b403d'
  inverse-surface: '#2f312e'
  inverse-on-surface: '#f1f1ec'
  outline: '#8f6f6c'
  outline-variant: '#e4beb9'
  surface-tint: '#b91c1c'
  primary: '#93000b'
  on-primary: '#ffffff'
  primary-container: '#b91c1c'
  on-primary-container: '#ffcdc7'
  inverse-primary: '#ffb4ab'
  secondary: '#855300'
  on-secondary: '#ffffff'
  secondary-container: '#fea619'
  on-secondary-container: '#684000'
  tertiary: '#474646'
  on-tertiary: '#ffffff'
  tertiary-container: '#5f5e5e'
  on-tertiary-container: '#dbd8d7'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb4ab'
  on-primary-fixed: '#410002'
  on-primary-fixed-variant: '#93000b'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474646'
  background: '#fafaf5'
  on-background: '#1a1c19'
  surface-variant: '#e3e3de'
typography:
  display-xl:
    fontFamily: DM Sans
    fontSize: 90px
    fontWeight: '800'
    lineHeight: 90px
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: DM Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 52px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: DM Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: DM Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: DM Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.65'
    letterSpacing: '0'
  body-md:
    fontFamily: DM Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-bold:
    fontFamily: DM Sans
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  max-width: 1265px
  gutter: 32px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
  section-gap: 120px
---

## Brand & Style

The design system is engineered for a digital marketing agency that prioritizes speed, impact, and surgical precision. The brand personality is "CobraCut"—lethal, efficient, and premium. It avoids the fluff of traditional creative agencies in favor of a results-obsessed aesthetic.

The visual style is a hybrid of **Minimalism** and **Glassmorphism**, grounded by high-contrast typography. It utilizes expansive whitespace to create a sense of elite positioning, while incorporating sharp, thin-line elements to suggest technical accuracy. The emotional response is one of confidence and high-stakes professionalism.

## Colors

The palette is anchored by a warm, bone-colored background (`#F5F5F0`) that feels more sophisticated and "gallery-like" than pure white. This is contrasted against a near-black foreground (`#111111`) for maximum legibility and authority.

- **Deep Crimson (#B91C1C):** Used for primary actions and "lethal" brand accents. It represents energy and aggressive growth.
- **Amber (#F59E0B):** Used sparingly as a highlight accent for alerts, conversion points, or status indicators, providing a sharp visual pop against the crimson.
- **Surface Tiers:** All cards and containers use semi-transparent white overlays with backdrop blurs to maintain the off-white warmth while creating depth.

## Typography

This design system utilizes **DM Sans** exclusively to maintain a clean, modern, and highly legible look across all touchpoints. 

The hierarchy is dominated by "Display XL" headings, set in ExtraBold with tight leading and negative letter-spacing to create a powerful, "in-your-face" brand presence. Body copy is set at a generous 18px with a 1.65 line-height to ensure the dense, data-driven content remains breathable and easy to consume. Labels use uppercase tracking to inject a sense of technical structure into the layout.

## Layout & Spacing

The layout follows a **Fixed Grid** model with a maximum container width of 1265px, centered on the viewport. A 12-column system is used with wide 32px gutters to maintain the "airy" feel.

- **Desktop:** Generous 120px gaps between major sections to prevent visual clutter and emphasize focus.
- **Tablet:** 8-column grid with 24px gutters.
- **Mobile:** 4-column grid with 20px side margins. 
Vertical rhythm is strictly maintained using multiples of 8px, ensuring that even with high whitespace, the layout feels intentional and engineered.

## Elevation & Depth

Hierarchy is achieved through **Glassmorphism** rather than traditional drop shadows. 

- **Surfaces:** Floating cards use a background of `rgba(255, 255, 255, 0.4)` with a `20px` backdrop blur. This allows the warm background color to bleed through while providing a distinct interactive surface.
- **Borders:** Every container and card is defined by a `0.5px` solid border (`rgba(17, 17, 17, 0.1)`). This "hairline" stroke provides a sharp, technical finish.
- **Interactions:** On hover, elements transition to a slightly higher opacity (e.g., `0.6`) and the border-color darkens. We avoid heavy ambient shadows to maintain a flat, modern architectural feel.

## Shapes

The design system employs a consistent `12px` (0.75rem) corner radius for all primary containers, buttons, and input fields. This specific radius provides a "soft-tech" feel—it is noticeably rounded but retains enough structural integrity to feel professional and "cut."

- **Small elements (Checkboxes, Tags):** Use `4px` radius.
- **Buttons & Cards:** Use the standard `12px` radius.
- **Media (Images/Video):** Use the standard `12px` radius to maintain a unified silhouette.

## Components

### Buttons
- **Primary:** Deep Crimson (`#B91C1C`) background, white text, 12px radius. Heavy weight label.
- **Secondary:** Transparent background, 0.5px near-black border, 12px radius.
- **Interactive:** All buttons feature a 200ms ease-in-out transition on hover, shifting slightly in scale (1.02x) to suggest precision.

### Input Fields
- **Style:** Subtle 0.5px border with a faint glassmorphic background. 
- **Focus:** The border transitions to Deep Crimson with a 2px outer glow of the same color at 10% opacity.

### Cards
- **Construction:** 0.5px border, 12px radius, backdrop-filter: blur(20px). 
- **Padding:** 32px internal padding for desktop, 24px for mobile.

### Specialized Components
- **The "Cobra" Divider:** Horizontal rules are 0.5px thick, often starting from the center and fading out to the edges (gradient stroke) to lead the eye toward content.
- **Results Badge:** High-contrast Amber (`#F59E0B`) chips used to highlight KPIs and growth percentages.