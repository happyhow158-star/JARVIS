# JARVIS — Full-stack AI Assistant

A dark-premium, responsive AI workspace built with Next.js App Router, TypeScript, Prisma/PostgreSQL, and the OpenAI API.

## Included
- Email/password signup and login with bcrypt password hashing and signed HTTP-only session cookies
- Per-user chat history stored in PostgreSQL
- Assistant, Writer, Code, and Research modes
- OpenAI-powered chat and image understanding (image uploads limited to 5 MB in the UI)
- Browser speech-to-text input where supported
- Responsive dark dashboard, conversation management, and sign out

## Requirements
- Node.js 20+
- PostgreSQL database
- OpenAI API key

## Run locally
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and fill in `DATABASE_URL`, `OPENAI_API_KEY`, and a strong random `AUTH_SECRET`.
3. Generate Prisma client and create tables: `npx prisma generate && npx prisma db push`
4. Start the development server: `npm run dev`
5. Open http://localhost:3000 and create an account.

## Deploy
Deploy the repository to Vercel (or another Node hosting provider). Configure the same environment variables in the hosting dashboard and run `npx prisma db push` against your production PostgreSQL database before first use.

## Security / production checklist
- Use a long, unique `AUTH_SECRET`; never commit `.env`.
- Add rate limiting to signup and `/api/chat` before public launch.
- Add email verification, password reset, abuse monitoring, and account deletion before production use.
- Consider object storage for images instead of sending base64 data through the API.
- Configure database backups and usage limits. Keep your OpenAI key server-side only.
- Add CSRF/origin protections and a stricter content-security policy appropriate to your deployment.
- Speech recognition depends on browser/device support and may send audio to the browser vendor.

## Project structure
- `src/app` — pages and API routes
- `src/components` — authentication and assistant UI
- `src/lib` — Prisma and session helpers
- `prisma/schema.prisma` — PostgreSQL data model

JARVIS is a starter application, not a hosted service. You must provide your own database, API key, and deployment account.
