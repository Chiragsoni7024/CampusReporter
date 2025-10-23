# Campus Problem Reporter - Design Guidelines

## Design Approach

**Selected Framework**: Material Design with Modern Civic Tech Aesthetic  
**Rationale**: This utility-focused application prioritizes clarity, efficiency, and trustworthiness - essential for a campus issue reporting system. Material Design provides excellent patterns for forms, data tables, and status tracking while maintaining visual appeal for hackathon presentation.

**Key Design Principles**:
- Trust & Transparency: Clear status indicators and visual feedback
- Efficiency First: Minimal clicks to report and track issues
- Actionable Design: Every element serves a functional purpose
- Professional Yet Approachable: Modern design that feels official but student-friendly

---

## Core Design Elements

### A. Color Palette

**Primary Colors**:
- Primary Blue: 217 91% 60% (Trust, official campus tool)
- Primary Dark: 217 91% 45% (Interactive states)
- Light mode background: 0 0% 98%
- Dark mode background: 220 20% 10%

**Status Colors**:
- Success/Resolved: 142 76% 36%
- Warning/Pending: 45 93% 47%
- Error/High Priority: 0 84% 60%
- Info/Medium Priority: 199 89% 48%

**Neutral Palette**:
- Text Primary (Light): 220 20% 10%
- Text Secondary (Light): 220 15% 40%
- Text Primary (Dark): 0 0% 98%
- Text Secondary (Dark): 220 10% 70%

**Accent Color**: 283 75% 60% (Sparingly for CTAs and highlights)

### B. Typography

**Font Families**:
- Primary: 'Inter' (Google Fonts) - Clean, modern, excellent readability
- Headings: 'Poppins' (Google Fonts) - Strong, confident presence

**Type Scale**:
- Hero Heading: text-5xl md:text-6xl font-bold (Poppins)
- Section Heading: text-3xl md:text-4xl font-semibold (Poppins)
- Card Heading: text-xl font-semibold (Poppins)
- Body Large: text-lg (Inter)
- Body: text-base (Inter)
- Small/Caption: text-sm (Inter)

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 8, 12, 16, 20  
Example: p-4, gap-8, mt-12, py-20

**Container Strategy**:
- Max width: max-w-7xl for content sections
- Form containers: max-w-2xl centered
- Dashboard tables: max-w-full with horizontal scroll on mobile
- Padding: px-4 md:px-6 lg:px-8

**Grid Systems**:
- Feature cards: grid-cols-1 md:grid-cols-3 gap-8
- Dashboard stats: grid-cols-2 md:grid-cols-4 gap-4
- Form layout: Single column with generous spacing

---

## D. Component Library

### Navigation
- Sticky top navigation with backdrop blur
- Logo left, navigation center, CTA button right
- Mobile: Hamburger menu with slide-in drawer
- Active state: Underline indicator with primary color

### Homepage Hero
- Full-width section with gradient overlay (h-screen or min-h-[600px])
- Centered content with tagline, description, and dual CTA buttons
- Primary CTA: Solid primary blue with white text
- Secondary CTA: Outline white with backdrop blur
- Hero image: Wide campus/students image with 40% opacity overlay

### Form Components
- Input fields: Bordered with focus ring (ring-2 ring-primary)
- Dropdowns: Custom styled with chevron icon
- File upload: Drag-and-drop zone with dotted border and upload icon
- Labels: text-sm font-medium above inputs with mb-2
- Validation: Red border on error with error message below
- Success toast: Slide in from top-right with checkmark icon

### Map Section
- Full-width container with rounded corners (rounded-xl)
- Height: min-h-[600px]
- Filter controls: Horizontal pill buttons above map
- Marker popups: Card-style with shadow, category badge, and status indicator
- Category badges: Rounded pills with category-specific colors

### Dashboard Table
- Striped rows for better readability (odd:bg-gray-50)
- Sticky header row
- Status badges: Rounded pills (Resolved=green, Pending=yellow)
- Priority indicators: Colored dots or text labels
- Action buttons: Small outlined buttons with icons
- Responsive: Horizontal scroll on mobile with minimum column widths

### Stats Summary Panel
- Card grid showing key metrics
- Large numbers (text-3xl font-bold) with icons
- Colored left border indicating metric type
- Subtle shadow: shadow-md

### Media Gallery
- Masonry grid layout for images (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- Thumbnail previews with hover overlay
- Video thumbnails: Play icon overlay
- Modal: Full-screen backdrop with close button, centered media

### About Us
- Team cards: Grid layout with photos, names, roles
- Circular profile images (rounded-full)
- Card hover: Subtle lift effect (hover:shadow-lg transition)

---

## E. Interactions & Animations

**Use Sparingly - Only Where Functional**:

- Page transitions: Fade in (opacity 0 to 100) on load
- Button hover: Scale 105% subtly
- Form submission: Loading spinner on submit button
- Success notification: Slide-in animation from right
- Map markers: Bounce on hover
- Dashboard filters: Smooth height transition when expanding/collapsing
- Mobile menu: Slide-in from right (transform translateX)

---

## Images

**Hero Image**: 
Wide panoramic campus photograph showing students, buildings, and greenery. Apply dark overlay (opacity-40) for text readability. Position: Background cover, center.

**About Us**: 
Three team member photos - professional headshots or casual team photos. Circular crops, consistent sizing (w-32 h-32).

**Dashboard Icons**: 
Use Heroicons library (CDN) for all UI icons - outline style for navigation, solid for status indicators.

---

## Page-Specific Guidelines

**Homepage**: 
Full-screen hero with dual CTAs, followed by 3-column feature grid explaining "Report", "Track", "Resolve". Include stats counter section showing impact numbers.

**Report Form**: 
Clean centered form (max-w-2xl) with progress indicator if multi-step. Group related fields with subtle dividers. Large submit button at bottom.

**Map Page**: 
Minimal chrome around map to maximize viewing area. Filter controls in compact horizontal toolbar above map. Legend showing marker color meanings.

**Dashboard**: 
Left sidebar with filter options, main area with stats panel above table. Export/print buttons in top-right corner.

**About Us**: 
Hero section with team mission, followed by 3-column team grid, ending with hackathon credit footer.

---

## Dark Mode Implementation

Toggle in navigation bar. Use CSS variables or Tailwind dark: variant throughout. Maintain color contrast ratios (WCAG AA). Dim backgrounds, increase surface elevation with subtle borders instead of heavy shadows.