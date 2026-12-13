# Event Ticket Booking

An event ticket booking application with a React and TypeScript frontend and an Express, TypeScript, PostgreSQL, and Prisma API. Users can discover and filter upcoming events, register or sign in, book tickets, and manage their bookings. Admins can create and manage events and seat availability.

## Features

- Cookie-based JWT authentication with HTTP-only, same-site cookies.
- Event discovery and filtering by name, venue, category, dates, and price.
- Ticket booking and cancellation with seat availability updated transactionally.
- Admin tools for creating, updating, deleting events, and adding seats.
- PostgreSQL persistence through Prisma.

## Requirements

- Node.js and npm
- PostgreSQL

## Run locally

### 1. Configure PostgreSQL and the API

In a terminal, from the repository root:

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

Edit `backend/.env` and set `DATABASE_URL` to your PostgreSQL database and `JWT_SECRET` to a long, random value. `PORT` defaults to `3000`; `DIRECT_URL` is optional and is for Prisma commands when the app connection uses a transaction pooler. For example:

```env
DATABASE_URL="postgresql://postgres:your-password@localhost:5432/event_booking?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
PORT=3000
```

Create/update the database schema and start the API:

```powershell
npm run db:push
npm run dev
```

The API is available at `http://localhost:3000/`. A JSON status response at the root indicates that the server is running.

### 2. Start the frontend

Open a second terminal at the repository root:

```powershell
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`). The Vite development server proxies `/api` requests to `http://localhost:3000`, so keep the backend running while using the app.

### 3. Optional: create an admin account

Register the account first, then set `ADMIN_EMAIL` in `backend/.env` to that account's email and run the following from `backend`:

```powershell
npm run admin:promote
```

Sign in again to obtain an authentication cookie with the updated role.

## API overview

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register an account |
| `POST` | `/api/auth/login` | Public | Sign in |
| `GET` | `/api/events` | Authenticated | List upcoming events |
| `GET` | `/api/events/search` | Authenticated | Filter events |
| `POST` | `/api/events` | Admin | Create an event |
| `PUT` | `/api/events/:id` | Admin | Update an event |
| `DELETE` | `/api/events/:id` | Admin | Delete an event without bookings |
| `POST` | `/api/events/:id/add-seats` | Admin | Increase event capacity |
| `POST` | `/api/events/:id/book` | Authenticated | Book tickets |
| `GET` | `/api/bookings/me` | Authenticated | List the signed-in user's bookings |
| `POST` | `/api/bookings/:id/cancel` | Booking owner | Cancel a booking before the event starts |

Authentication uses the `auth_token` HTTP-only cookie; tokens are not returned in the response body and are not accepted via an `Authorization` header. See [backend/README.md](backend/README.md) for request details and database configuration.

## Tests and checks

Run the backend tests from `backend`:

```powershell
npm test
```

The tests use Node's test runner through `tsx` and do not require a live database. Frontend and backend checks:

```powershell
# From frontend
npm run lint
npm run build

# From backend
npm run build
```

### Test report

Executed locally on December 13, 2026:

| Check | Result |
| --- | --- |
| Backend test suite (`npm test`) | Passed — 9 tests, 0 failures |
| Backend TypeScript/Prisma build (`npm run build`) | Passed |
| Frontend TypeScript/Vite build (`npm run build`) | Passed |
| Frontend lint (`npm run lint`) | Passed |

## Screenshots

The logged-out event discovery screen is saved at [screenshots/event-ticket-booking.png](screenshots/event-ticket-booking.png).

## My AI Usage

I used GitHub Copilot CLI during this assessment to inspect the existing backend and frontend, help verify setup and test commands, and prepare this project documentation. I ran the backend tests, both builds, and the frontend linter locally and recorded their actual results rather than relying on generated claims.

AI assistance helped me move faster through repository familiarization and documentation. I treated its output as a suggestion: I checked the package scripts and application configuration, ran the commands, and reported limitations rather than inventing results. I can discuss the prompts, verification, and decisions made during the assessment.

The assessment instructions also request an unedited transcript in `prompts/`. Export the current session using the Copilot CLI `/share file prompts/copilot-session.md` command. The transcript should be committed exactly as exported; do not replace it with a summary.
