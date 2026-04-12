# AGENTS.md

## Commands
- `npm run dev` - Start dev server
- `npm run build` - Build for production  
- `npm run preview` - Preview production build

## Tech Stack
- Astro 4.16.0 with `@astrojs/node` SSR adapter
- better-sqlite3 (creates `data/app.db` automatically)
- bcryptjs for password hashing
- In-memory session auth (Map, not persistent)
- marked + dompurify for markdown rendering

## Database Schema (Enhanced)
- `users` - User accounts
- `notes` - Notes with: title, content, is_reminder, reminder_date, tags, is_pinned, created_at
- `tools_usage` - Timer/stopwatch history
- `user_settings` - Theme, sound preferences
- `shared_notes` - Note sharing tokens

## Key Files
- `src/lib/db.ts` - Database setup and queries
- `src/lib/auth.ts` - Session management
- `src/lib/types.ts` - TypeScript interfaces
- `src/lib/utils.ts` - Markdown, tags, countdown utilities
- `src/layouts/BaseLayout.astro` - Theme system (light/dark/system)
- `src/components/BaseLayout.astro` - Layout with theme support
- `src/pages/api/login.ts` - Login with validation
- `src/pages/api/register.ts` - Register with validation
- `src/pages/api/logout.ts` - Logout endpoint
- `public/manifest.json` - PWA manifest

## Features Implemented
- Theme switching: light/dark/system (saved to localStorage)
- Markdown support in notes (marked + dompurify)
- Note pinning
- Tags (JSON array in notes table)
- Reminders with datetime
- URL preview detection
- Note sharing (generate token)
- PWA support (manifest.json)
- Mobile-first responsive design

## Development Notes
- Sessions are in-memory; lost on server restart
- Session cookie: 8 hours maxAge
- No built-in test runner configured
- No lint/typecheck scripts in package.json
- Input validation: email format, password length (3-100 chars)
- Search functionality: `?q=` query param
- Reminders run client-side when app is open