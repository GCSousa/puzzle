---
name: Daily Calendar Puzzle
colors:
  surface: '#f4fbf8'
  surface-dim: '#d4dcd9'
  surface-bright: '#f4fbf8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef5f2'
  surface-container: '#e8efec'
  surface-container-high: '#e2eae7'
  surface-container-highest: '#dde4e1'
  on-surface: '#161d1b'
  on-surface-variant: '#3c4a46'
  inverse-surface: '#2b3230'
  inverse-on-surface: '#ebf2ef'
  outline: '#6b7a76'
  outline-variant: '#bacac5'
  surface-tint: '#006b5f'
  primary: '#006b5f'
  on-primary: '#ffffff'
  primary-container: '#2dd4bf'
  on-primary-container: '#00574d'
  inverse-primary: '#3cddc7'
  secondary: '#855300'
  on-secondary: '#ffffff'
  secondary-container: '#fea619'
  on-secondary-container: '#684000'
  tertiary: '#6d3bd7'
  on-tertiary: '#ffffff'
  tertiary-container: '#c9b2ff'
  on-tertiary-container: '#5b22c4'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#62fae3'
  primary-fixed-dim: '#3cddc7'
  on-primary-fixed: '#00201c'
  on-primary-fixed-variant: '#005047'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d0bcff'
  on-tertiary-fixed: '#23005c'
  on-tertiary-fixed-variant: '#5516be'
  background: '#f4fbf8'
  on-background: '#161d1b'
  surface-variant: '#dde4e1'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  heading-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-base:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  label-bold:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  puzzle-num:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 12px
  margin-mobile: 16px
---

## Brand & Style

This design system centers on a **Minimalist** and **Tactile** aesthetic tailored for a daily habit-forming experience. The brand personality is calm, intellectually stimulating, and unpretentious, mirroring the "brain-gym" success of Wordle. 

The visual strategy focuses on clarity and focus, using generous whitespace to reduce cognitive load. While the interface is fundamentally minimalist, it incorporates subtle tactile depth to make the puzzle pieces feel physically interactable. This is achieved through soft shadows and consistent corner radii, creating a modern, mobile-first environment that feels premium yet accessible.

## Colors

The palette is bifurcated into a neutral structural foundation and a vibrant functional spectrum for game mechanics. 

- **Structural Neutrals:** For Light Mode, use `neutral_light` for the main background and `surface_light` for elevated cards. In Dark Mode, transition to `neutral_dark` (deep charcoal) and `surface_dark`.
- **Puzzle Palette:** Pieces utilize a "Soft Vibrant" logic—saturated enough to be distinct but with enough luminance to remain easy on the eyes. Use `primary_color_hex` (Teal), `secondary_color_hex` (Orange), `tertiary_color_hex` (Purple), and `accent_color_hex` (Green) for the tetrimino-style calendar pieces.
- **Emphasis:** The `highlight_today` color is reserved exclusively for the current date or critical interactive feedback, ensuring immediate visual orientation.

## Typography

This design system utilizes **Inter** for its exceptional legibility on mobile screens and its neutral, systematic character. 

- **Hierarchy:** Large display titles are bold and tightly tracked for a modern look. 
- **Utility:** Labels use uppercase and increased tracking for clarity at small sizes.
- **Puzzle Context:** Grid numbers (dates) should use the `puzzle-num` style, centered within their respective cells, ensuring they remain legible even when overlaid by translucent puzzle pieces.

## Layout & Spacing

The system follows a **4px baseline rhythm**. For mobile-first delivery, a flexible grid is used with a minimum side margin of `margin-mobile` (16px).

- **The Calendar Grid:** The central puzzle board is a fixed-ratio square container that scales fluidly to the device width, maintaining a consistent `gutter` between date cells.
- **Padding:** Use `md` (16px) for internal card padding and `lg` (24px) for vertical section spacing to maintain the minimalist breathability.

## Elevation & Depth

To achieve a tactile feel without clutter, the design system employs **Ambient Shadows** and **Tonal Layering**.

- **Level 0 (Background):** Flat `neutral_light` or `neutral_dark`.
- **Level 1 (Board/Cards):** Subtle 1px stroke (low-opacity neutral) or a very soft, diffused shadow (Blur: 8px, Y: 2px, Opacity: 0.05) to lift the calendar board from the background.
- **Level 2 (Active Pieces):** When a user drags a puzzle piece, elevation increases (Blur: 16px, Y: 8px, Opacity: 0.15) to signify it is in a "floating" state above the grid.
- **Dark Mode:** Shadows should be replaced by subtle inner glows or lighter border strokes to signify depth, as shadows are less effective on dark surfaces.

## Shapes

The design system uses a **Rounded** shape language to evoke a friendly, game-like feel.

- **Puzzle Cells:** Use `rounded` (0.5rem) to ensure they feel like individual units while forming a cohesive grid.
- **Action Buttons:** Use `rounded-xl` (1.5rem) or pill-shapes for primary actions like "Submit" or "Share" to differentiate them from the square grid units.
- **Icons:** Use Lucide icons with a 2px stroke weight and slightly rounded caps/joins to match the component geometry.

## Components

- **Puzzle Pieces:** These are the hero components. They should have a solid fill from the vibrant palette, a very subtle inner highlight on the top edge for a 3D effect, and `rounded` corners.
- **Calendar Cells:** Empty cells are represented by a light grey/charcoal outline or a soft-filled square. Today's cell features a `highlight_today` border or small corner indicator.
- **Primary Buttons:** High-contrast fills (typically the Primary Teal) with white text. Apply a subtle "press" animation that reduces scale to 0.98.
- **Control Chips:** Used for toggling modes (e.g., "Easy", "Hard") or viewing "Past Puzzles". These should use the `label-bold` type style.
- **Modals (Game Over/Stats):** Centered overlays with `rounded-xl` corners, using a backdrop blur (Glassmorphism) to keep the finished puzzle visible in the background.
- **Icons:** Lucide-style icons should be sized at 24x24px for navigation and 20x20px within buttons or chips.