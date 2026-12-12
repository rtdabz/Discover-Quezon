# Project Structure

```text
quezon/
├── prisma/
│   ├── schema.prisma          # MySQL schema (Users, Roles, Content, Verification, Logs)
│   └── seed.ts                # Seeds 31 PSA barangays, 9 destination candidates, demo data
├── public/
│   └── images/                # Local editorial landscape & destination SVG assets
├── src/
│   ├── app/
│   │   ├── (public)/          # Public website layout & pages
│   │   │   ├── page.tsx       # Discover Quezon homepage (/)
│   │   │   ├── about/         # Municipal profile, PSA 2024 census, 31 barangays
│   │   │   ├── explore/       # Destination directory & [slug] detail pages
│   │   │   ├── culture/       # Cultural heritage & respectful stewardship
│   │   │   ├── discover-local/# Businesses, cafes, accommodations, shops
│   │   │   ├── community/     # 31 barangays & community services
│   │   │   ├── events/        # Upcoming & past events
│   │   │   ├── stories/       # Editorial journal & [slug] article pages
│   │   │   ├── maps/          # Interactive Leaflet / OpenStreetMap view
│   │   │   └── contact/       # Inquiry & correction submission page
│   │   ├── admin/
│   │   │   ├── login/         # Auth.js credentials login
│   │   │   └── (protected)/   # Role-aware CMS layout, dashboard, & [module] views
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/ # Auth.js route handler
│   │   │   └── contact/       # Validated contact & correction API endpoint
│   │   ├── globals.css        # Design tokens & Tailwind v4 theme
│   │   └── layout.tsx         # Root layout with Newsreader & Manrope fonts
│   ├── components/
│   │   ├── admin/             # CMS sidebar shell
│   │   ├── cards/             # Destination, Article, Verification & Publication badges
│   │   ├── forms/             # Contact & correction form
│   │   ├── layout/            # Footer & PageHeader
│   │   ├── maps/              # Client-only Leaflet map & dynamic wrapper
│   │   ├── navigation/        # Responsive public header
│   │   ├── sections/          # Directory filters, barangay search, Motion reveal
│   │   └── ui/                # Reusable shadcn/ui primitives
│   ├── config/                # Site configuration & navigation
│   ├── data/                  # Initial 31 barangays, 9 destination candidates, demo data
│   ├── lib/                   # Auth.js config, Prisma singleton, permissions, utils
│   └── types/                 # Strict TypeScript domain & NextAuth types
├── .env.example
├── DEVELOPMENT_GUIDELINES.md
├── IMPLEMENTATION_STATUS.md
└── README.md
```
