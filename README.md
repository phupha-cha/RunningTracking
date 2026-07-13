# Running Tracking

Elite performance running analytics. Next.js 15 web app + NestJS API + MongoDB, styled after the "Kinetic Performance" Stitch design.

## Structure

- `apps/web` — Next.js 15, Tailwind v4, shadcn/ui, TanStack Query/Table, Recharts
- `apps/api` — NestJS, Mongoose, Swagger (docs at `/api/docs`)

## Run locally

```sh
npm run db        # start MongoDB (Docker)
npm run dev:api   # API on :3001
npm run dev:web   # web on :3000
```

Copy `apps/api/.env.example` to `apps/api/.env` if it doesn't exist.
