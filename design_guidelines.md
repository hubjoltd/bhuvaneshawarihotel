# Design Guidelines: Modern Hotel Booking Mobile Web App

## Design Approach
**Reference-Based Approach** inspired by premium hospitality platforms (Airbnb, Booking.com) with modern mobile app aesthetics. Focus on visual storytelling through imagery, intuitive navigation, and seamless booking flow optimized for mobile-first interactions.

## Core Design Principles
1. **Mobile-First Excellence** - Every interaction optimized for thumb reach and one-handed use
2. **Visual Immediacy** - Large, high-quality imagery drives emotional connection
3. **Effortless Discovery** - Minimal taps to key information and actions
4. **Trust Through Transparency** - Clear pricing, availability, and direct communication options

---

## Typography System

**Primary Font:** Inter or DM Sans (modern, clean, excellent mobile readability)  
**Secondary Font:** Playfair Display or Crimson Pro (elegant serif for luxury touch)

**Hierarchy:**
- Hero Headlines: 2.5rem (40px), Bold, Primary Font
- Page Titles: 1.75rem (28px), Semibold, Primary Font  
- Section Headers: 1.25rem (20px), Semibold, Primary Font
- Card Titles: 1.125rem (18px), Semibold, Primary Font
- Body Text: 1rem (16px), Regular, Primary Font
- Small Text: 0.875rem (14px), Regular, Primary Font
- Captions: 0.75rem (12px), Medium, Primary Font

---

## Layout & Spacing System

**Tailwind Spacing Units:** Primarily use 2, 4, 6, 8, 12, 16, 20 for consistent rhythm

**Mobile Viewport:**
- Page Padding: px-4, py-6
- Section Spacing: space-y-8 to space-y-12
- Card Gaps: gap-4 to gap-6
- Bottom Navigation Height: h-16 with safe-area-inset-bottom

**Grid System:**
- Category Cards: Single column on mobile (grid-cols-1)
- Room Cards: Single column with full-width imagery
- Amenity Icons: Grid of 3-4 columns (grid-cols-3 md:grid-cols-4)

**Safe Zones:**
- Top padding: pt-6 (below status bar)
- Bottom padding: pb-20 or pb-24 (above navigation)
- Horizontal margins: mx-4 for content containment

---

## Component Library

### 1. Bottom Navigation Bar
**Structure:** Fixed position at bottom, 5 icons with labels, glass-morphism effect with backdrop blur
- Height: 64px (h-16)
- Icons: 24px with 12px labels below
- Active state: Filled icon with accent indicator line above
- Layout: Evenly distributed using flexbox (justify-around)

### 2. Home Page - Category Cards
**Hero Section:**
- Full-width hero image (aspect-ratio 16:9 or 3:2)
- Overlay gradient (dark bottom fade)
- Welcome headline overlaid on image
- Search bar or "Explore Rooms" CTA button with blurred background

**Category Grid:**
- Large card style (min-height 180px)
- Background image with gradient overlay
- Category name in bold white text
- Room count subtitle
- Subtle shadow and rounded corners (rounded-2xl)
- Tap area with scale transform feedback

### 3. Rooms Listing Page
**Room Cards:**
- Full-width image carousel (swipeable, aspect-ratio 4:3)
- Carousel dots indicator below image
- Room name and type (e.g., "Deluxe Suite")
- Price per night prominently displayed
- Star rating and review count
- Amenities icon grid (WiFi, AC, TV, etc.) using 20px icons
- "View Details" button with chevron
- Card spacing: mb-6

**Amenity Icons:** Use Heroicons with 20px size in a 3-column grid with labels

### 4. Booking Calendar
**Calendar Component:**
- Month header with navigation arrows
- 7-column grid for days
- Date cells: 44px × 44px (optimal touch target)
- Availability states: Available (default), Booked (strike-through or dimmed), Selected (highlight)
- Legend explaining availability indicators
- Category filter tabs at top
- Scroll behavior: Vertical month stack

### 5. Contact Page
**Call & WhatsApp Buttons:**
- Large touch-friendly buttons (h-14 to h-16)
- Icon + label layout (side-by-side)
- WhatsApp green accent, Phone blue accent
- Full-width or side-by-side layout
- Icon size: 24px

**Enquiry Form:**
- Input fields with floating labels
- Text input: Name (h-12)
- Date picker: Preferred dates (h-12)
- Textarea: Message (h-32 min-height)
- Submit button: Full-width, h-12
- Form spacing: space-y-4
- Focus states with border accent

### 6. About Page
**Content Structure:**
- Hero image of property (aspect-ratio 16:9)
- Hotel description in readable text blocks (max-w-prose)
- Feature highlights in icon + text cards (2-column grid on mobile)
- Location map embed
- Policies and information in accordion components

---

## Interactive Elements

**Buttons:**
- Primary CTA: h-12, rounded-full, font-semibold, px-8
- Secondary: h-10, rounded-lg, font-medium, px-6
- Icon buttons: w-10 h-10, rounded-full
- All buttons with blurred backgrounds when overlaid on images

**Touch Targets:** Minimum 44px × 44px for all interactive elements

**Transitions:** 200ms ease-in-out for state changes

**Loading States:** Skeleton screens with shimmer animation for image loading

---

## Images Strategy

**Required Images:**
1. **Home Page Hero:** Wide property exterior/lobby shot (1200×675px minimum)
2. **Category Cards:** 4-6 category images (room types) - 800×600px each
3. **Room Listings:** 3-5 images per room in carousel format - 1000×750px
4. **About Page Hero:** Property highlight image - 1200×675px
5. **Placeholder:** Elegant placeholder for loading states

**Image Treatment:**
- Rounded corners: rounded-xl to rounded-2xl
- Subtle shadow on cards
- Gradient overlays on hero sections (linear from transparent to dark 40%)
- Lazy loading with blur-up effect

---

## Page-Specific Layouts

**Home:** Hero (50vh) → Category Grid (space-y-4) → Quick Actions

**Rooms:** Filter/Sort Bar → Scrollable Room Cards (space-y-6)

**Calendar:** Category Tabs → Month Selector → Calendar Grid → Legend

**Contact:** Quick Actions (Call/WhatsApp) → Enquiry Form → Location Info

**About:** Hero → Description → Features Grid → Policies Accordion

---

## Accessibility & Performance

- High contrast text on images (always with overlay)
- Focus indicators on all interactive elements (2px accent border)
- Semantic HTML structure
- Touch-friendly spacing (minimum 8px between interactive elements)
- Optimized image formats (WebP with fallbacks)
- Smooth scroll behavior
- Reduced motion respecting prefers-reduced-motion

This design creates a premium, app-like mobile experience that prioritizes visual appeal, ease of booking discovery, and direct customer communication while maintaining privacy and offline capabilities.