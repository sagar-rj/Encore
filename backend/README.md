# Event Ticket Booking API

REST API built with Express, TypeScript, PostgreSQL, Prisma, and JWT authentication.

## Run locally

### Prerequisites

- Node.js and npm
- A running PostgreSQL server and an empty database for the API

Run all commands below from the `backend` project directory.

### Setup

1. Install the project dependencies:

   ```sh
   npm ci
   ```

2. Create your local environment file by copying `.env.example` to `.env`.
   In PowerShell, run `Copy-Item .env.example .env`; in macOS/Linux, run
   `cp .env.example .env`.

3. Edit `.env` and configure these values:

   | Variable | Required | Description |
   | --- | --- | --- |
   | `DATABASE_URL` | Yes | PostgreSQL connection string for the running API. Point it to your database. |
   | `JWT_SECRET` | Yes | Long, random secret used to sign authentication tokens. Replace the example value. |
   | `DIRECT_URL` | No | Direct PostgreSQL connection used by Prisma commands. Set this when `DATABASE_URL` uses a transaction pooler. |
   | `PORT` | No | API port; defaults to `3000`. |
   | `ADMIN_EMAIL` | No | Email address to promote when using the admin setup instructions below. |

   For example, a local PostgreSQL database URL may look like
   `postgresql://postgres:your-password@localhost:5432/event_booking?schema=public`.
   Generate a random JWT secret with
   `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`
   and put the output in `.env`. Do not commit `.env` or share its secrets.
   If your provider uses a transaction pooler (such as Supabase on port
   `6543`), get the direct connection URL from the provider dashboard and set
   it as `DIRECT_URL`. Prisma commands use `DIRECT_URL` when it is set; the API
   uses `DATABASE_URL`.

4. Create or update the database tables:

   ```sh
   npm run db:push
   ```

5. Start the development server:

   ```sh
   npm run dev
   ```

   The API listens at `http://localhost:3000` by default. Check that it is
   running by opening `http://localhost:3000/`; it should return a JSON status
   message. Set `PORT` in `.env` to use a different port.

6. Run the tests in a separate terminal:

   ```sh
   npm test
   ```

To compile the project instead of using the development server, run
`npm run build`, then start it with `npm start`.

## Authentication and admin account

Register with `POST /api/auth/register` and log in with `POST /api/auth/login`. Both set an `auth_token` cookie; the JWT is not returned in the response body and is not accepted through an `Authorization` header. The cookie is HTTP-only, SameSite Strict, Secure in production, and expires after 24 hours. Browsers send it automatically with same-site event and booking requests.

Non-browser clients must retain the cookie from the login response and send it with authenticated requests. For example, with `curl`:

```sh
curl -i -c cookies.txt -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"your-password"}' \
  http://localhost:3000/api/auth/login
curl -b cookies.txt http://localhost:3000/api/bookings/me
```

Public registration always creates a regular user. To grant admin rights, register the intended account, set its email as `ADMIN_EMAIL` in `.env`, then run `npm run admin:promote`. The account must log in again to receive a cookie with the admin role.

## API

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Create an account (`name`, `email`, `password`) |
| `POST` | `/api/auth/login` | Public | Log in (`email`, `password`) |
| `GET` | `/api/events` | Authenticated | List upcoming events |
| `GET` | `/api/events/search` | Authenticated | Filter by `name`, `venue`, `category`, `startDate`, `endDate`, `minPrice`, or `maxPrice` |
| `POST` | `/api/events` | Admin | Create event (`eventCode`, `name`, `venue`, `category`, `date`, `price`, `totalSeats`) |
| `PUT` | `/api/events/:id` | Admin | Update event details |
| `DELETE` | `/api/events/:id` | Admin | Delete an event without bookings |
| `POST` | `/api/events/:id/add-seats` | Admin | Add seats (`seats`) |
| `POST` | `/api/events/:id/book` | Authenticated | Book tickets (`tickets`) |
| `GET` | `/api/bookings/me` | Authenticated | List the signed-in user's bookings |
| `POST` | `/api/bookings/:id/cancel` | Booking owner | Cancel a booking before its event starts |

Booking and cancellation update the booking and available seat count within database transactions. A booking stores its ticket count, confirmed/cancelled status, creation time, and total price using the event price at booking time.
