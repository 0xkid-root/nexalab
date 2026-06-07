# NexaLab Landing Page - Senior Level Project Structure

## Directory Overview

```
project/
├── app/
│   ├── layout.tsx           # Root layout with metadata & fonts
│   ├── page.tsx             # Main page importing all sections
│   └── globals.css          # Design tokens & theme colors
├── components/
│   ├── common/              # Shared components
│   │   ├── Navbar.tsx       # Navigation with mobile menu
│   │   └── Footer.tsx       # Footer with social links & sitemap
│   ├── sections/            # Page sections (each section is a component)
│   │   ├── Hero.tsx         # Hero section with CTA
│   │   ├── Stats.tsx        # Key statistics
│   │   ├── Services.tsx     # 6 service cards
│   │   ├── About.tsx        # Company about section
│   │   ├── Projects.tsx     # Featured projects grid
│   │   ├── Testimonials.tsx # Client testimonials
│   │   ├── WhyChooseUs.tsx  # Why choose us features
│   │   ├── Process.tsx      # Development process timeline
│   │   ├── TechStack.tsx    # Technology tools
│   │   ├── FAQ.tsx          # Accordion FAQ
│   │   └── CTA.tsx          # Call to action section
│   └── ui/                  # shadcn components
│       └── button.tsx       # Button component
├── constants/
│   └── content.ts           # All content data (services, projects, testimonials, etc.)
├── types/
│   └── index.ts             # TypeScript interfaces & types
└── lib/
    └── utils.ts             # Utility functions (cn for class merging)
```

## Key Features

### Design System
- **Color Palette**: Professional blue-based theme with 3-5 colors
- **Design Tokens**: All colors defined in `globals.css` using CSS custom properties
- **Responsive**: Mobile-first approach with Tailwind CSS breakpoints
- **Typography**: Geist Sans for headings and body, clean and modern

### Component Architecture
- **Modular**: Each section is a standalone component with no props (self-contained)
- **Data Separation**: All content lives in `constants/content.ts` for easy updates
- **Type Safety**: Full TypeScript with interfaces in `types/index.ts`
- **Reusable**: Common components (Navbar, Footer) are shared across sections

### Content Management
All content is stored in `constants/content.ts`:
- `SERVICES`: 6 service cards with icons
- `PROJECTS`: 6 featured project showcases
- `TESTIMONIALS`: 3 client testimonials with ratings
- `FAQ`: 6 frequently asked questions with accordion
- `STATS`: 4 key statistics
- `TECH_STACK`: 15 technology tools
- `WHY_CHOOSE_US`: 6 company differentiators
- `PROCESS_STEPS`: 4-step development process

### Sections (12 Total)
1. **Navbar** - Sticky navigation with mobile menu
2. **Hero** - Main headline with CTA buttons & mock-ups
3. **Stats** - Key metrics (50+, 20+, 10+, 5+)
4. **Services** - 6 service cards with icons & descriptions
5. **About** - Company story with team image
6. **Projects** - 6 featured projects with images
7. **Testimonials** - 3 client testimonials with avatars
8. **Why Choose Us** - 6 reason cards
9. **Process** - 4-step development timeline
10. **Tech Stack** - 15 technology badges
11. **FAQ** - Accordion with 6 questions
12. **CTA** - Call-to-action section
13. **Footer** - Company info, links, contact details

## Styling Approach
- **Tailwind CSS**: Utility-first approach
- **Semantic tokens**: Uses design token variables (primary, muted, foreground, etc.)
- **Responsive patterns**: Flexbox for layout, Grid for multi-column sections
- **Animations**: Hover effects, transitions, scale transforms
- **Accessibility**: Semantic HTML, proper heading hierarchy, ARIA labels

## Development Notes
- All components are server components (no 'use client' except Navbar & FAQ for interactivity)
- No external API calls - all data is hardcoded in constants
- Mobile menu uses useState for interactivity
- FAQ uses accordion pattern with state management
- Images use unsplash URLs for placeholder content

## Customization Guide
1. **Update colors**: Edit `globals.css` CSS custom properties
2. **Change content**: Edit `constants/content.ts`
3. **Modify layout**: Edit individual components in `components/sections/`
4. **Add sections**: Create new file in `components/sections/` and import in `app/page.tsx`
5. **Update metadata**: Edit `app/layout.tsx` metadata object

## Build Info
- **Framework**: Next.js 16.2.6 with Turbopack
- **Styling**: Tailwind CSS with shadcn/ui
- **Icons**: Lucide React
- **Deployment**: Ready for Vercel deployment
- **Build time**: ~5 seconds with Turbopack
- **Status**: Successfully builds with no errors or warnings
