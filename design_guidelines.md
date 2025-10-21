# RenovArt Design Guidelines

## Design Approach

**Selected Approach**: Reference-Based (Industry Leaders)
Drawing inspiration from Houzz, premium architecture firm websites, and Airbnb's trust-building aesthetic to create a professional renovation showcase that emphasizes craftsmanship and visual storytelling.

**Key Design Principles**:
- Visual storytelling through transformation showcases
- Trust-building through professional presentation
- Craftsmanship emphasis via clean, sophisticated design
- Mobile-first responsive experience

---

## Core Design Elements

### A. Color Palette

**Primary Colors** (derived from logo):
- Deep Charcoal: 220 15% 20% (primary text, headers)
- Warm Terracotta: 15 75% 55% (accent from logo, CTAs)
- Soft Cream: 40 40% 95% (backgrounds, light sections)

**Supporting Colors**:
- Pure White: 0 0% 100% (clean backgrounds)
- Slate Gray: 220 10% 60% (secondary text)
- Success Green: 145 60% 45% (for trust badges, accents)

**Dark Mode** (secondary priority):
- Background: 220 20% 12%
- Card surfaces: 220 15% 18%
- Text: 40 40% 95%

### B. Typography

**Primary Font**: Montserrat (Google Fonts) - Professional, modern sans-serif
- Headings: 600-700 weight
- H1: text-5xl to text-6xl (3rem to 3.75rem)
- H2: text-4xl (2.25rem)
- H3: text-2xl (1.5rem)

**Secondary Font**: Open Sans (Google Fonts) - Clean, readable body text
- Body: 400 weight, text-base to text-lg
- Captions: 400 weight, text-sm

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 4, 8, 12, 16, 20, 24, and 32 for consistent rhythm
- Section padding: py-16 to py-24 (desktop), py-12 to py-16 (mobile)
- Component spacing: gap-8, gap-12
- Container: max-w-7xl with px-4 to px-8

**Grid Structure**:
- Desktop: 3-column portfolio grid, 2-column features
- Tablet: 2-column
- Mobile: Single column stacking

### D. Component Library

**Navigation**:
- Sticky header with blur backdrop
- Logo left-aligned, menu items right
- Mobile hamburger menu with full-screen overlay
- CTA button in header: "Get Free Quote"

**Hero Section**:
- Full-width hero image showcasing stunning renovation work
- Height: 85vh on desktop, 70vh on mobile
- Overlay gradient: from bottom (220 15% 10% at 80% opacity) to transparent
- Centered content with logo integration
- Headline: "Transform Your Space with RenovArt"
- Subheading emphasizing Haiti's premier renovation firm
- Dual CTAs: "View Portfolio" (primary) and "Contact Us" (outline with blur backdrop)

**About Section**:
- Two-column layout: Image left (team/workspace photo), content right
- Emphasis on Haiti location, expertise, and quality commitment
- Trust indicators: Years experience, projects completed, satisfied clients

**Services Showcase**:
- 3-column grid using feature cards
- Icons from Heroicons (home, building, tools variants)
- Services: Residential Renovation, Commercial Transformation, Custom Design Solutions
- Hover lift effect on cards

**Portfolio Gallery**:
- Masonry-style grid with before/after imagery
- Large featured project at top
- Filter buttons: All, Residential, Commercial
- Lightbox modal on click showing project details
- Minimum 6-8 project showcases

**Before/After Slider**:
- Dedicated section with interactive comparison slider
- 2-3 transformation examples
- Dramatic visual impact

**Testimonials**:
- Carousel with 3 testimonials visible on desktop
- Client photo, name, project type, and quote
- Star ratings (5-star system)
- Subtle background with shadow cards

**Contact Section**:
- Two-column: Form left, info/map right
- Form fields: Name, Email, Phone, Project Type (dropdown), Message
- Business details: Address in Port au Prince, phone, email
- Embedded Google Maps
- "We typically respond within 24 hours" trust message

**Footer**:
- Three-column layout
- Column 1: Logo, brief description, social links
- Column 2: Quick navigation links
- Column 3: Contact information, business hours
- Copyright and credentials row at bottom

### E. Images

**Critical Image Requirements**:

1. **Hero Image**: Large, high-impact renovation showcase (modern interior or exterior transformation) - full-width, 85vh height
2. **About Section**: Professional team photo or workspace image showing craftsmanship
3. **Portfolio Gallery**: 6-8 before/after transformation images (mix of residential and commercial)
4. **Before/After Slider**: 2-3 dramatic transformation pairs with slider interaction
5. **Testimonial Photos**: 3-4 client headshots (diverse, professional)

All images should convey quality, professionalism, and transformation - use placeholder services with renovation/construction/interior design keywords.

### F. Animations

Use sparingly and purposefully:
- Fade-in on scroll for sections (subtle, 0.3s duration)
- Hover lift on portfolio cards (translateY -4px)
- Smooth scroll behavior for anchor navigation
- Before/after slider drag interaction

---

## SEO Optimization

**Meta Requirements**:
- Title: "RenovArt - Premier Renovation Services in Port au Prince, Haiti"
- Description: "Transform your space with RenovArt, Haiti's leading renovation firm. Specializing in residential and commercial renovations with exceptional craftsmanship."
- Keywords: Haiti renovation, Port au Prince construction, home renovation Haiti, commercial renovation
- Open Graph tags for social sharing with hero image
- Structured data: LocalBusiness schema with Haiti location
- Alt text for all images describing renovation work

**Technical**:
- Semantic HTML5 structure
- Heading hierarchy (single H1, logical H2-H3 flow)
- Fast-loading images (WebP format preferred)
- Mobile viewport meta tag
- Lazy loading for below-fold images

---

## Mobile Responsiveness

- Mobile-first breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly buttons (minimum 44x44px)
- Hamburger menu for mobile navigation
- Stacked layouts for mobile (no horizontal scrolling)
- Optimized image sizes per breakpoint
- Larger tap targets for CTAs on mobile

---

## Trust & Conversion Elements

- "Free Consultation" CTA prominence
- Client testimonials with real attribution
- "Trusted by 200+ Haiti Homeowners" social proof
- Professional certifications/memberships badges in footer
- "Response within 24 hours" promise
- Portfolio showcasing diversity of projects
- Clear contact information throughout