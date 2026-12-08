# Multi-Tenant Booking SaaS — Specification

## 1. Overview
A multi-tenant restaurant table slot booking backend system built around fixed **60-minute time slots**, role-based access control, and database-enforced concurrency safety without requiring multi-document transactions.

## 2. Entities & Relationships
- **User:** Platform account (`id`, `name`, `email`, `passwordHash`, `globalRole` / account profile, timestamps).
- **Restaurant:** A tenant business (`id`, `ownerId` -> `User`, `name`, `timezone`, `openingTime`, `closingTime`, `isActive`, timestamps).
- **Table:** A bookable table inside a restaurant (`id`, `restaurantId` -> `Restaurant`, `tableNumber`, `capacity`, `isActive`, timestamps).
- **StaffMembership:** Maps users to restaurants with operational staff privileges (`id`, `restaurantId` -> `Restaurant`, `userId` -> `User`, `role` (`staff`), `status` (`active` | `revoked`), timestamps).
- **Booking:** A single 60-minute slot reservation (`id`, `restaurantId` -> `Restaurant`, `tableId` -> `Table`, `customerId` -> `User`, `slotStart` (UTC ISO / Date aligned to hourly slot), `status` (`confirmed` | `cancelled` | `completed` | `no_show`), timestamps).

### Relationships
- `User` (Owner) **1 : N** `Restaurant`
- `Restaurant` **1 : N** `Table`
- `Restaurant` **1 : N** `StaffMembership` (linking `User` to `Restaurant`)
- `Table` **1 : N** `Booking`
- `User` (Customer) **1 : N** `Booking`

## 3. Role Matrix (`Customer`, `Staff`, `Owner`)

| Capability / Action | Customer | Staff (assigned restaurant) | Owner (owns restaurant) |
| :--- | :---: | :---: | :---: |
| Browse active restaurants & tables | Yes | Yes | Yes |
| View available 60-min slots for a table/date | Yes | Yes | Yes |
| Create a booking (`status: confirmed`) | Yes | Yes (on behalf if needed) | Yes |
| View own bookings | Yes | Yes | Yes |
| Cancel own booking | Yes | Yes | Yes |
| View all bookings of the restaurant | No | Yes | Yes |
| Update booking status (`completed`, `no_show`, `cancelled`) | No | Yes | Yes |
| Create / update / toggle tables | No | No | Yes |
| Add / revoke `StaffMembership` | No | No | Yes |
| Create / update restaurant settings | No | No | Yes |

## 4. Planned API List

### Auth
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Authenticate and issue session/token
- `POST /api/auth/logout` — Clear session/token

### Restaurants & Tables
- `POST /api/restaurants` — Create a restaurant (`Owner`)
- `GET /api/restaurants` — List active restaurants
- `GET /api/restaurants/:restaurantId` — Get restaurant details
- `PATCH /api/restaurants/:restaurantId` — Update restaurant info (`Owner`)
- `POST /api/restaurants/:restaurantId/tables` — Add a table (`Owner`)
- `GET /api/restaurants/:restaurantId/tables` — List tables in a restaurant
- `PATCH /api/tables/:tableId` — Update table capacity or active status (`Owner`)

### Staff Membership
- `POST /api/restaurants/:restaurantId/staff` — Assign a staff member (`Owner`)
- `GET /api/restaurants/:restaurantId/staff` — List staff members (`Owner`)
- `PATCH /api/staff-memberships/:membershipId` — Activate or revoke staff membership (`Owner`)

### Slots & Bookings
- `GET /api/tables/:tableId/slots?date=YYYY-MM-DD` — List 60-minute slots and availability
- `POST /api/bookings` — Create a confirmed 60-minute slot booking (`Customer` / authenticated user)
- `GET /api/bookings/my` — List current user's bookings
- `GET /api/restaurants/:restaurantId/bookings` — List restaurant bookings (`Owner` / `Staff`)
- `PATCH /api/bookings/:bookingId/cancel` — Cancel a booking (`Customer` owner of booking, `Staff`, or `Owner`)
- `PATCH /api/bookings/:bookingId/status` — Update booking status (`Staff` / `Owner`)

## 5. Why the 60-Minute Slot Model + Partial Unique Index?
- **Predictable time boundaries:** Fixing slots to 60-minute intervals (`slotStart` aligned on the hour) avoids arbitrary interval-overlap math (`startA < endB && endA > startB`) and makes availability queries and UI slot grids straightforward.
- **Race-condition safety without transactions:** A partial unique index on `{ table: 1, slotStart: 1 }` with `partialFilterExpression: { status: "confirmed" }` enforces at the database engine level that two concurrent requests cannot both hold a `confirmed` booking for the same table and `slotStart`.
- **Clean re-booking after cancellation:** Because the unique constraint only applies while `status === "confirmed"`, cancelling a booking frees the slot for a new `confirmed` booking while preserving historical records for auditability.
- **Trade-offs noted:** Variable dining durations (e.g., 45 or 90 minutes) and cross-midnight/timezone edge cases require explicit normalization rules in application logic and future iterations.