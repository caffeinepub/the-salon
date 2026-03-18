# The Salon — Luxury Salon Landing Page

## Current State
New project. No existing frontend or backend logic.

## Requested Changes (Diff)

### Add
- Full landing page with 8 sections: Navbar, Hero, Salon Interior, Services, Experience/Luxury, Gallery, Contact, Footer
- All AI-generated images with warm beige/gold tones
- Scroll-based fade-in animations (IntersectionObserver)
- Hover effects on service cards and gallery items
- Clickable phone number (tel: link), embedded Google Maps iframe
- Google Fonts: Cormorant Garamond or Playfair Display for headings, Lato/Inter for body

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Generate all AI images: hero model, salon interior, 4 service images, experience products, 6 gallery images
2. Build React frontend with all 8 sections
3. Implement scroll animations with IntersectionObserver
4. Wire Google Fonts, OKLCH/Tailwind tokens matching the beige/gold palette
5. Ensure full mobile/tablet/desktop responsiveness
6. No booking forms or buttons anywhere — phone number + Google Maps only
