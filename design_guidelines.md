# BCA Portfolio Design Guidelines

## Design Approach
**Reference-Based Approach** drawing inspiration from modern developer portfolios (Linear's clean aesthetic + contemporary portfolio sites like Awwwards showcases) with emphasis on showcasing technical work professionally while maintaining creative impact.

**Core Principles:**
- Code-meets-design aesthetic: Technical proficiency presented beautifully
- Project-first philosophy: Work speaks louder than words
- Scannable hierarchy: Visitors should grasp value in 3 seconds
- Professional credibility: BCA degree deserves enterprise-level polish

---

## Color Palette

**Dark Mode Primary (Default):**
- Background: 222 20% 12% (deep charcoal)
- Surface: 222 18% 16% (elevated panels)
- Primary: 220 90% 65% (vibrant blue - confidence/tech)
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 70%

**Light Mode:**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 220 85% 55%
- Text Primary: 222 20% 15%
- Text Secondary: 222 15% 45%

**Accent Colors (use sparingly):**
- Success/Active: 142 75% 50% (emerald for project completion)
- Highlight: 280 65% 60% (subtle purple for hover states)

---

## Typography

**Font Families:**
- Primary: 'Inter' (all weights 400-700) - body text, UI elements
- Display: 'Space Grotesk' (500-700) - hero headlines, section titles
- Code: 'JetBrains Mono' - skill tags, technical elements

**Type Scale:**
- Hero Display: 3.5rem/4rem (sm: 2.5rem/3rem)
- Section Headers: 2.5rem/3rem (sm: 2rem/2.5rem)
- Subsections: 1.5rem/2rem
- Body Large: 1.125rem/1.75rem
- Body: 1rem/1.5rem
- Small/Caption: 0.875rem/1.25rem

**Text Treatments:**
- Hero: Bold display font, gradient text effect on name
- Headings: Semi-bold, ample letter-spacing (0.02em)
- Body: Regular weight, optimized line-height (1.6-1.8)

---

## Layout System

**Spacing Primitives:** Consistent use of 4, 8, 12, 16, 24, 32 units
- Component padding: p-8 to p-12
- Section spacing: py-24 to py-32 (desktop), py-16 (mobile)
- Element gaps: gap-4, gap-8, gap-12

**Grid Structure:**
- Container: max-w-7xl mx-auto px-6
- Projects: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Skills: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Education/Timeline: Single column with side accents

---

## Component Library

### Navigation
Fixed header with blur backdrop, logo left + nav links right, mobile hamburger menu, active state underline indicator

### Hero Section
Full viewport height (min-h-screen), split layout: left 60% (text/CTA), right 40% (professional photo with geometric frame), animated gradient background subtly shifting, typing effect on role/tagline

### About Section  
Two-column layout: narrative left, quick stats/highlights right (education year, location, specialization), timeline graphic showing BCA journey milestones

### Skills Showcase
Category-grouped pill badges (Languages, Frameworks, Tools, Databases), hover reveals proficiency level via progress ring, use of monospace font for tech names, interactive filter by category

### Projects Gallery
Card-based grid layout, each card: thumbnail image, title, 2-line description, tech stack tags, live/GitHub links with icons, hover elevates card with shadow increase, "Featured" badge on top projects

### Education Timeline
Vertical timeline with dot connectors, BCA degree prominent with institution logo, semester highlights expandable, achievement badges inline, GPA/honors displayed tastefully

### Contact Section
Split design: left (heading + social links as large icon buttons), right (contact form with name, email, message fields), footer with copyright and optional secondary nav

### Micro-interactions
- Smooth scroll with section reveal animations (fade-up on scroll into view)
- Skill pills pulse gently on hover
- Project cards lift with 8px transform and enhanced shadow
- Links underline-expand animation (left to right)
- CTA buttons scale-in on hover (1.02 scale)

---

## Images

**Hero Image:** Professional headshot or creative developer workspace photo, placed in right 40% of hero with subtle border radius (rounded-2xl), optional: geometric accent shapes overlaying corners

**Project Thumbnails:** Screenshots or mockups of each project (16:9 ratio), displayed within project cards with rounded corners, use placeholder gradient backgrounds when actual images load

**About Section:** Optional secondary photo showing workspace/coding environment, smaller scale than hero, integrated with timeline or stats display

---

## Accessibility & Polish

- All interactive elements keyboard navigable with visible focus states (ring-2 ring-primary)
- Dark mode toggle in header (respects system preference by default)
- Form inputs maintain dark mode theming with proper contrast
- Skip-to-content link for screen readers
- Semantic HTML5 structure (header, main, section, footer)
- ARIA labels on icon-only buttons

---

## Unique Differentiators

**Code Aesthetic Elements:**
- Dot-grid pattern subtly visible in hero background
- Terminal-style section dividers (horizontal rules with terminal prompt icons)
- Skill tags styled like VS Code syntax highlighting
- Project links with folder/file icons matching actual code structure
- Easter egg: Konami code triggers special animation/message

**Professional Touches:**
- Downloadable resume button (prominent in hero)
- "Open to opportunities" status indicator (green dot if available)
- Project case study modal/expanded view option
- Testimonials/recommendations section (if applicable)
- Blog/articles integration for thought leadership