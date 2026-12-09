
# Architectural Decisions

## ADR-001: PostgreSQL Over MongoDB for Multi-Tenant Booking SaaS

- **Status:** Accepted (9 Dec 2026)
- **Context:** The booking platform requires multi-tenant isolation, role-based access (`Owner`, `Staff`, `Customer`), 60-minute fixed slot scheduling, and strict protection against double-booking under concurrent requests.

- **Decision:** I Use **PostgreSQL** (`booking_dev` and `booking_test`) with parameterized SQL via `pg` Pool instead of MongoDB.

- **Why PostgreSQL:**

  - **Relational Integrity & Foreign Keys:** Entities like `users`, `restaurants`, `dining_tables`, `staff_memberships`, and `bookings` have explicit relational links and ownership boundaries.
  - **Concurrency & Partial Unique Indexes:** PostgreSQL enforces constraints and partial unique indexes directly in the database so two concurrent requests cannot double-book the same table and slot.
  - **Clear Constraint Error Codes:** Standard SQL/PostgreSQL error codes (such as `23505` unique violation, `23503` foreign key violation, `22P02` invalid input syntax) make error mapping predictable.
- **Trade-offs:** Requires explicit SQL schema/migration setup and test database cleanup (`TRUNCATE`) between automated tests.