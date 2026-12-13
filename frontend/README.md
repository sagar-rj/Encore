# Encore frontend

Responsive React + TypeScript event-booking SPA, styled with Tailwind CSS to carry the supplied Vault template's minimal, editorial look. Feature-specific UI and API modules live in `src/features/auth`, `src/features/events`, `src/features/bookings`, and `src/features/layout`. Reusable UI is in `src/components/shared`; `src/api/client.ts` owns the Axios instance and request/response interceptors.

## Run locally

1. Start the backend API on `http://localhost:3000` (see the backend README for database setup).
2. From this directory, install dependencies and start Vite:

   ```sh
   npm install
   npm run dev
   ```

The Axios client prefixes requests with `/api`, sends the HTTP-only authentication cookie, and normalizes backend errors. Vite proxies `/api` requests to the backend. The production bundle can be checked with `npm run build`; run the source linter with `npm run lint`.

## Included flows

- Register and sign in.
- Browse and filter upcoming events by name, venue, category, dates, and price.
- Book multiple tickets and view or cancel eligible bookings.
- Admin event creation, editing, deletion, and seat additions.
