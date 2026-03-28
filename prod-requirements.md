# Product Requirements and Build Plan

## Project
- **Name:** Email Copywriter Portfolio (MVP)
- **Version:** 1.0
- **Primary Objective:** Convert visitors (clients and hiring managers) into qualified conversations.
- **Build Approach:** Step-by-step implementation with explicit approval after each micro-step.

## Build Method (Approval-Gated)
- Work in **micro-steps**.
- After each step:
  - implementation stops,
  - output is reviewed,
  - next step starts only after explicit "go ahead."
- This document is the execution source of truth for the MVP.

## Product Context
An early-career email copywriter/marketer needs a conversion-focused portfolio that presents real work with professional clarity. The site must establish trust quickly, communicate strategy (not just writing), and offer low-friction contact pathways.

## MVP Scope (P0)
1. Hero section with value proposition and 2 CTAs:
   - `View My Work`
   - `Book a Discovery Call`
2. About section with professional positioning and tools experience.
3. Two case studies:
   - GDG Abuja DevFest 2025 Newsletter
   - Mailchimp campaign (named or anonymized)
4. Services snapshot.
5. Contact section with:
   - `mailto:` email action
   - Calendly booking action
6. CV download CTA in header and contact sections.
7. Mobile-responsive layout (280px and above).
8. Baseline SEO metadata (title, description, Open Graph).

## Out of Scope (MVP Guardrails)
- Blog/insights section
- Advanced analytics implementation
- Contact form backend
- Multi-language support
- Client portal/private dashboards

## Information Architecture (Single-Page MVP)
1. Header/Nav
2. Hero
3. About
4. Services
5. Case Studies
6. Contact
7. Footer

## Technical Requirements

### Performance
- Target: <3s load on mid-tier mobile (4G-like conditions).
- Optimize images and avoid heavy client-side libraries in MVP.

### Accessibility
- WCAG AA contrast minimum.
- Alt text on all meaningful images.
- Keyboard-accessible interactive elements.
- Proper semantic heading hierarchy.

### Responsiveness
- Baseline support: `375px` viewport and above.
- Single-column flow on small screens with readable line length.

### Design Tone
- Professional and corporate.
- Restrained palette (neutral + 1-2 accent colors).
- No playful visuals, unnecessary animations, or visual clutter.

### SEO
- Unique page title and meta description.
- Open Graph metadata for clean social sharing previews.

## Content Strategy for Case Studies (Problem -> Approach -> Result)

### Case Study 1: GDG Abuja DevFest 2025
- Context and objective
- Role and scope
- Subject line + preview text
- Email body excerpt or screenshot
- Available outcomes (open/click rates if available)

### Case Study 2: Mailchimp Campaign
- Company context (named or anonymized)
- Campaign objective
- Setup + copy responsibilities
- Sample visuals with redactions if needed
- Measurable outcomes and key learning

## Execution Plan (Micro-Steps)

### Step 1 (Current)
- Create this `prod-requirements.md` file in:
  - `/Users/mowo/Desktop/Mowo/Portfolio/prod-requirements.md`

### Step 2
- Create local project folder:
  - `/Users/mowo/Desktop/Mowo/Portfolio/copywriter-portfolio`

### Step 3
- Initialize Next.js + TypeScript project scaffold.

### Step 4
- Connect local project to the GitHub repository `copywriter-portfolio`.

### Step 5
- Establish base project structure:
  - sections/components
  - content/data modules
  - assets directories

### Step 6
- Build layout shell and nav/header with core CTAs.

### Step 7
- Implement Hero and About sections.

### Step 8
- Implement Services section.

### Step 9
- Implement Case Study section structure and placeholders.

### Step 10
- Insert full case study content (with anonymization handling if required).

### Step 11
- Implement Contact + CV + Calendly actions.

### Step 12
- Add SEO metadata and social preview basics.

### Step 13
- Responsive and accessibility pass.

### Step 14
- Add automated testing setup and first test suite:
  - Unit tests for reusable UI components.
  - Integration tests for critical section rendering and CTA visibility.
  - End-to-end smoke test for core conversion paths (View Work, Book Call, Download CV, Email link).

### Step 15
- Final QA checklist and deploy preparation.

### Step 16
- Move this file into project root:
  - from `/Users/mowo/Desktop/Mowo/Portfolio/prod-requirements.md`
  - to `/Users/mowo/Desktop/Mowo/Portfolio/copywriter-portfolio/prod-requirements.md`

## Acceptance Criteria (MVP)
- All P0 sections are visible and functional on desktop and mobile.
- All primary CTAs are wired and testable:
  - `View My Work`
  - `Book a Discovery Call`
  - `Download CV`
  - `Email`
- Both case studies follow Problem -> Approach -> Result structure.
- No placeholder lorem ipsum in shipped content.
- Automated tests exist and pass for MVP-critical flows before launch.
- Lighthouse-style quality check (performance/accessibility/SEO) passes agreed minimum baseline.

## Open Decisions (Must Confirm Before Final Content Lock)
1. Is the Mailchimp case study public or anonymized?
2. What hard metrics are available for each case study?
3. Final professional email address for `mailto:`.
4. Final CV PDF filename and location.
5. Final Calendly URL.
6. Availability of testimonials for post-MVP insertion.
7. Preferred custom domain.

## Notes
- Keep this file updated after each approved step.
- Do not skip approval checkpoints.
- The fastest winning path is: clear content, proof-backed case studies, and frictionless contact actions.
