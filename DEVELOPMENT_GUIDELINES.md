# Development Guidelines

## 1. Editorial & Data Integrity Standards
- **Independent Identity:** Never imply municipal government ownership or official endorsement.
- **No Fabricated Facts:** Never invent entrance fees, opening hours, contact numbers, GPS coordinates, ratings, operating statuses, historical dates, government officials, or safety conditions.
- **Explicit Verification States:** Every record carries both a `PublicationStatus` (`DRAFT`, `PENDING_REVIEW`, `PUBLISHED`, `REVISION_REQUESTED`, `ARCHIVED`) and an independent `VerificationStatus` (`UNVERIFIED`, `NEEDS_REVIEW`, `VERIFIED`, `OUTDATED`).
- **PSA Census Attribution:** Always pair the 114,521 population figure with its 2024 PSA Census reference year.
- **Indigenous Cultural Respect:** Never fabricate or disclose restricted cultural knowledge.

## 2. Architecture & Security
- Keep `DATABASE_URL`, `AUTH_SECRET`, and `CLOUDINARY_API_SECRET` strictly server-side.
- Validate all incoming API payloads with `zod`.
- Enforce server-side role checks (`ADMINISTRATOR` vs `EDITOR`) via `src/lib/permissions.ts` and `auth()` in protected routes.
- Never fake database persistence or authentication success.

## 3. Design System

The public site and CMS share the color tokens in [`src/app/globals.css`](src/app/globals.css). The [Municipality of Quezon Citizen’s Charter](https://quezonbukidnon.gov.ph/wp-content/uploads/2022/01/Municipality-of-Quezon-Bukidnon-Updated-Citizens-Charter-2021.pdf#page=1) provides a reference for the municipal seal. No published digital color specification was found in the municipal references reviewed. The values below are Discover Quezon’s municipal-inspired interface palette.

Use Newsreader for editorial headings and Manrope for UI and body text. Use the Tailwind names below the CSS variables, such as `bg-surface`, `text-primary`, and `border-input`, to share the palette across routes.

| Role | CSS tokens | Use |
| --- | --- | --- |
| Primary green | `--primary` `#173B32`, `--primary-hover` `#122F28`, `--primary-foreground` white | Navigation, page headings, primary actions, links, and focus indicators. |
| Secondary green | `--secondary` `#45624F`, `--secondary-hover` `#354E3E`, `--secondary-surface` `#EAF0EA` | Secondary controls, neutral editorial labels, and nature categories. Use `--secondary-foreground` for text on the solid secondary color. |
| White and warm surfaces | `--surface` `#FFFFFF`, `--background` `#FAF8F3`, `--surface-subtle` `#F5F0E6`, `--surface-hover` `#EDE7DA` | White for cards and forms, warm neutrals for page backgrounds, alternating sections, and hover states. |
| Primary and secondary text | `--foreground` `#242A27`, `--muted-foreground` `#58645C` | Body copy, table cells, captions, and placeholders. |
| Borders and focus | `--border` `#E6E4DC`, `--border-strong` `#D9D6CC`, `--input` `#858D83`, `--ring` primary green | Light borders for separators and cards. Use the stronger input border for fields and the focus color for keyboard outlines. |
| Purple | `--accent-heritage` `#60467A`, `--heritage-surface` `#F3EDF9` | Culture, editorial content, heritage destinations, and the Editor role label. |
| Blue | `--accent-civic` `#2D5877` | Community services, maps, municipal statistics, and water-based destinations. |
| Yellow and gold | `--accent-celebration` `#765310`, `--on-media-accent` `#F4D69D` | Event categories, calendar icons, and small highlights. Use the pale gold on dark surfaces. |
| Garnet red | `--accent-announcement` `#853747` | Event and announcement headings. |
| Dark and photographic surfaces | `--media-scrim` `#102B24`, `--media-deep` `#0B211B`, `--on-media` white, `--on-media-muted` warm ivory | Hero and showcase overlays, captions, and text on dark media. Use white with green text for a primary action on dark media. |

### Functional states

Use these tokens for badges and feedback. Each state needs a clear text label. Paired surfaces and borders use the `-surface` and `-border` suffixes.

| State | Foreground | Surface | Border | Use |
| --- | --- | --- | --- | --- |
| Success | `--success` `#236345` | `#E8F5ED` | `#B9D8C7` | Verified and published records, successful submissions. |
| Warning | `--warning` `#714512` | `#FFF3DE` | `#E6CD9C` | Pending review, requested revisions, and research cautions. |
| Information | `--information` `#225469` | `#EAF4F8` | `#BED8E3` | Workflow notices and demonstration records. |
| Error | `--error` `#A12D24` | `#FCEDEB` | `#EDC3BD` | Failed actions, denied access, and outdated records. Use `--error-hover` `#82241D` for destructive button hover. |

Use neutral badges for draft, archived, and unverified records. Keep editorial accents on small labels and icons so they remain distinct from status badges. Check foreground and surface pairs against [WCAG 2.2 contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), including keyboard focus and any opacity applied over images. The interface uses a light theme with dedicated tokens for dark media and the footer.
