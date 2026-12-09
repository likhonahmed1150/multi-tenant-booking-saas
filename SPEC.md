## Database & Storage
- **Database:** PostgreSQL (`booking_dev` for development/manual testing, `booking_test` for automated Jest test suites with per-test truncation).
- **Booking Rule:** Fixed 60-minute time slots (`slot_start`), RBAC (`Owner`, `Staff`, `Customer`), and database-level concurrency protection (partial unique index on active/confirmed bookings).

## Core Tables & ER Diagram
- `users`: `id`, `name`, `email` (unique), `password_hash`, `created_at`
- `restaurants`: `id`, `owner_id` (FK -> `users.id`), `name`, `timezone`, `opening_time`, `closing_time`, `is_active`, `created_at`
- `dining_tables`: `id`, `restaurant_id` (FK -> `restaurants.id`), `table_number`, `capacity`, `is_active`, `created_at`
- `staff_memberships`: `id`, `restaurant_id` (FK -> `restaurants.id`), `user_id` (FK -> `users.id`), `role`, `status`, `created_at`
- `bookings`: `id`, `restaurant_id` (FK -> `restaurants.id`), `table_id` (FK -> `dining_tables.id`), `customer_id` (FK -> `users.id`), `slot_start`, `status`, `created_at`

```text
users (1) ────< (N) restaurants (1) ────< (N) dining_tables (1) ────< (N) bookings
  │                     │                                                 ▲
  │                     └────────────< (N) staff_memberships >────────────┘ (customer_id -> users.id)
  └──────────────────────────────────< (N) staff_memberships (user_id -> users.id)