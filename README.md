# Talvora Phase 1

Multi-tenant HRMS foundation using React/Vite, NestJS/Fastify, Mongoose, MongoDB and Joi.

## Run

1. Install Node.js 22+ and MongoDB (Atlas or local replica set; registration uses a transaction).
2. Run `npm install` from the repository root.
3. Copy `backend/.env.example` to `backend/.env` and set `JWT_ACCESS_SECRET` and `MONGODB_URI`.
4. Run `npm run dev:backend` and `npm run dev:frontend` in separate terminals.
5. In development, use a company hostname such as `abc.talvora.localhost` and set `ROOT_DOMAIN=talvora.localhost`.

## Phase 1 API

- `POST /api/v1/auth/register-company` — `{ companyName, subdomain, name, email, password }`.
- `POST /api/v1/auth/login` — company subdomain plus `{ email, password }`; returns an access token and sets an HTTP-only refresh cookie.
- `POST /api/v1/auth/refresh` — rotates the refresh cookie and returns a new access token.
- `POST /api/v1/auth/logout` — revokes the current refresh session.
- `GET /api/v1/employees` — list employees in the resolved tenant.
- `POST /api/v1/employees` — company admin/HR create an employee.
- `GET /api/v1/employees/:id`, `PATCH /api/v1/employees/:id`, `DELETE /api/v1/employees/:id` — tenant-scoped CRUD.

## Security design

Tenant context is derived from the validated hostname and active company record. Access JWTs carry a tenant ID and are rejected when the request hostname resolves to another tenant. Every employee repository operation includes tenant ID; request bodies cannot set or replace it. Refresh tokens are random, hashed in MongoDB, rotated on every refresh, stored only in an HTTP-only cookie, and token-family reuse revokes the family. Access tokens are held in memory by Redux and are not persisted.

## Verification

`npm test` runs the tenant repository isolation test. `npm run build` type-checks and builds both applications.

## Remaining Phase 1 hardening

Add full HTTP integration tests against a MongoDB replica set, production secret management, CSRF protection for cookie endpoints, audit-log persistence, platform-admin isolation, pagination, and deployment/DNS configuration before production launch.
