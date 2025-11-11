# Design Guidelines for Type-Driven Minimalist Portfolio

## Design Philosophy
Swiss design-inspired, editorial layout emphasizing typography, whitespace, and hierarchy. The design should feel airy, sophisticated, and technically elegant with a focus on content and visual restraint.

## Design Approach
**Selected Approach:** Design System + Editorial Influence
- Primary inspiration: Swiss typography principles (Grid systems, hierarchical type, negative space)
- Secondary reference: Medium/Notion for editorial content layouts
- Focus on readability, clarity, and timeless minimalism

## Core Design Elements

### Typography System
**Font Stack:**
- Primary: Inter or Work Sans (clean, geometric sans-serif)
- Use single font family with weight variations (300, 400, 600, 700)

**Hierarchy:**
- Display/Hero: text-6xl to text-8xl, font-light (300), tight leading (-0.02em)
- Headings: text-4xl to text-5xl, font-normal (400)
- Section Titles: text-2xl to text-3xl, font-semibold (600)
- Body: text-base to text-lg, font-normal (400), leading-relaxed
- Captions/Meta: text-sm, font-light (300), uppercase tracking-wide
- Project Tags: text-xs, uppercase, tracking-wider

**Reading Width:** 
- Max prose width: max-w-2xl (~60-75 characters)
- Constrained content blocks for optimal readability

### Layout System
**Spacing Scale:** Strict adherence to 4/8/16/32/64/128px increments
- Component padding: p-8, p-16, p-32
- Section spacing: py-32 (desktop), py-16 (mobile)
- Element gaps: gap-4, gap-8, gap-16
- Margins: m-4, m-8, m-16

**Grid Structure:**
- Container: max-w-7xl with generous horizontal padding (px-8 to px-16)
- Work grid: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- Asymmetric layouts allowed for visual interest

### Color Strategy
- Background: Pure white (bg-white) or subtle off-white (bg-gray-50)
- Text: Near-black (text-gray-900) for headlines, mid-gray (text-gray-600) for body
- Accents: Single accent color derived from user's brand (use sparingly for CTAs, links, active states)
- Borders: Subtle gray dividers (border-gray-200) at 1px thickness

## Component Library

### Hero Section
**Layout:** Type-driven, no large hero image
- Large display headline (text-7xl) with tight leading
- Subtitle/tagline in lighter weight below
- Minimal intro paragraph (max-w-xl)
- Generous vertical spacing (min-h-screen consideration with content centered vertically)

### About Section
- Two-column layout (desktop): Headshot left, bio content right
- Headshot: Circular or square frame, subtle shadow or border
- Bio: 2-3 paragraphs with optimal line length
- Social links: Horizontal row of icon-only links with subtle hover states

### Work Section (Project Grid)
**Card Design:**
- Minimal card with subtle border or no border (hover state adds shadow)
- Title: text-xl, font-semibold
- Tags: Small pills/badges with light background, uppercase text-xs
- Description: 2-3 lines, text-gray-600
- Consistent card heights with overflow hidden
- Grid spacing: gap-8 to gap-12

### Testimonials Section
**Layout:** Editorial quote blocks
- Large quote marks or no decorative elements
- Quote text: text-lg to text-xl, leading-relaxed, italic optional
- Attribution: Name in bold, title/company in lighter weight below
- Optional avatar: Small circular image, aligned with attribution
- Staggered or centered layout, not traditional carousel

### Contact Section
**Form Design:**
- Clean, borderless inputs with bottom border only (border-b-2)
- Label above input, text-sm uppercase
- Generous input padding (py-4)
- Submit button: Accent color, full-width or inline depending on layout
- Email link: Prominently displayed as alternative contact method

### Mosaic Gallery
**Dynamic Grid:**
- CSS Grid with varying column spans (grid-col-span-1 to span-2)
- Responsive breakpoints for density changes
- Images: High-quality placeholders with aspect ratio preserved
- Hover state: Subtle overlay with project title revealed

## Images

**Hero Section:** No large hero image - type-driven approach

**Project Cards/Gallery:**
- Auto-generated SVG hero images using project color palettes
- Abstract geometric compositions or device mockups
- Consistent aspect ratio (16:9 or 4:3)
- Generate using project tags and palette data from JSON

**About Section:**
- Professional headshot: 300x300px minimum, circular crop
- High contrast, well-lit photo against neutral background

**Testimonial Avatars:**
- Small circular images (64x64px)
- Optional but recommended for credibility

## Animations & Interactions
**Scroll-Based Reveals (Framer Motion):**
- Fade-in from bottom: opacity 0→1, translateY 20px→0
- Stagger children in grids: 50ms delay between items
- Subtle, not distracting - ease-out timing

**Hover States:**
- Project cards: Lift with shadow (translateY -4px, shadow-lg)
- Links: Underline expansion or color transition
- Buttons: Slight scale or background darkening

**NO complex parallax or heavy animations** - maintain minimalist ethos

## Accessibility
- High contrast text (WCAG AA minimum)
- Keyboard navigation for all interactive elements
- Semantic HTML structure
- Form labels properly associated

## Responsive Behavior
**Breakpoints:**
- Mobile: Single column, reduced spacing (py-16 vs py-32)
- Tablet (md:): 2-column grids, increased type sizes
- Desktop (lg:): Full 3-column grids, optimal spacing

**Typography Scaling:**
- Mobile: Reduce heading sizes by 1-2 steps
- Maintain reading comfort on all devices

## Key Design Principles
1. **Whitespace is Active:** Use generous negative space deliberately
2. **Hierarchy Through Scale:** Size and weight create visual order, not color
3. **Grid Discipline:** Align all elements to invisible grid
4. **Restraint:** Less is more - every element must justify its presence
5. **Editorial Quality:** Content presentation should feel curated and intentional

This design creates a timeless, professional portfolio that lets the work speak while demonstrating sophisticated design sensibility.