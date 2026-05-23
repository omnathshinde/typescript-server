# Express TypeScript Server

For a scalable backend system, folder structure is not just “where files go”.

It defines:

- scalability
- team collaboration
- maintainability
- testing strategy
- deployment strategy
- domain boundaries
- future microservice migration

Most junior projects fail because they structure by:

- controllers/
- services/
- routes/

This becomes chaos after 6 months.

A senior architecture structures by:

- business domains
- bounded contexts
- feature modules

---

## What I Would Use in Production

For:

- Express.js
- TypeScript
- Prisma
- PostgreSQL
- Redis

I use:

## → Feature-Based Modular Monolith Architecture

Because:

- scalable
- clean
- easy for teams
- easy microservice migration later

---

## WRONG Structure (Most Tutorials)

```txt id="xub7hy"
src/
 ├── controllers/
 ├── services/
 ├── routes/
 ├── models/
 └── utils/
```

Problem after scaling:

- 200 controllers
- 300 services
- impossible navigation
- tightly coupled code

Avoid this.

---

## Correct Enterprise Structure

```txt id="jlwmmk"
src/
│
├── app/
│   ├── server.ts
│   ├── app.ts
│   └── routes.ts
│
├── config/
│   ├── env.ts
│   ├── prisma.ts
│   ├── redis.ts
│   ├── logger.ts
│   └── telemetry.ts
│
├── modules/
│   ├── auth/
│   ├── users/
│   ├── products/
│   ├── orders/
│   └── payments/
│
├── shared/
│   ├── middleware/
│   ├── utils/
│   ├── constants/
│   ├── exceptions/
│   ├── types/
│   └── helpers/
│
├── infrastructure/
│   ├── database/
│   ├── cache/
│   ├── queue/
│   ├── storage/
│   └── messaging/
│
├── jobs/
├── tests/
└── docs/
```

---

## Why This Structure Scales

## 1. Domain Isolation

Each module owns its logic.

Example:

```txt id="6y7boc"
users/
orders/
payments/
```

Each is independent.

This allows:

- separate teams
- independent scaling
- easier debugging
- future microservices

---

## Real Module Structure

Example:

```txt id="65slrr"
modules/
 └── users/
      ├── controllers/
      ├── services/
      ├── repositories/
      ├── routes/
      ├── validators/
      ├── dto/
      ├── types/
      ├── events/
      ├── jobs/
      ├── tests/
      └── index.ts
```

---

## Inside Each Layer

---

## Controllers Layer

ONLY handles HTTP.

```txt id="snzqg7"
Request
Response
Status codes
Headers
```

NO business logic.

Good:

```ts id="bykgm7"
return userService.create(req.body);
```

Bad:

```ts id="u1z94e"
const hashed = bcrypt.hashSync(password);
```

---

## Service Layer

Contains:

- business logic
- workflows
- transactions
- orchestration

Example:

```txt id="nl3mzh"
create order
validate stock
process payment
send notification
```

---

## Repository Layer

ONLY database interaction.

Example:

```txt id="l4jlwm"
Prisma queries
Redis access
raw SQL
```

This abstraction matters massively later.

---

## Validation Layer

Use:

- Zod

Example:

```txt id="6kl9r7"
create-user.schema.ts
```

Keeps validation isolated.

---

## DTO Layer

DTO = Data Transfer Object

Controls:

- API contracts
- request shape
- response shape

Prevents leaking DB structure.

---

## Shared Folder

Contains reusable code.

Example:

```txt id="ee7yhr"
middleware/
logger/
errors/
pagination/
auth/
```

---

## Infrastructure Layer

VERY IMPORTANT.

Separates external systems.

Example:

```txt id="z4v9q9"
database/
s3/
redis/
kafka/
email/
```

This prevents vendor lock-in.

---

## Example Infrastructure Structure

```txt id="p6kiz5"
infrastructure/
 ├── database/
 │    └── prisma/
 │
 ├── cache/
 │    └── redis/
 │
 ├── storage/
 │    └── s3/
 │
 └── messaging/
      └── kafka/
```

---

## Config Layer

Only initialization/configuration.

Example:

```txt id="11r3w5"
prisma.ts
redis.ts
env.ts
logger.ts
```

NOT business logic.

---

## Route Registration Pattern

## app/routes.ts

```ts id="w7zgnf"
router.use("/users", userRoutes);
router.use("/orders", orderRoutes);
```

Clean.

---

## Environment Management

## env.ts

Never directly use:

```ts id="r2x5ga"
process.env.JWT_SECRET;
```

everywhere.

Instead:

```ts id="8pq7rt"
export const env = {
	JWT_SECRET: process.env.JWT_SECRET!,
};
```

Centralized config.

---

## Error Handling Strategy

Centralized errors:

```txt id="0xzj2x"
AppError
ValidationError
AuthError
DatabaseError
```

Single error middleware.

---

## Logging Structure

```txt id="3r6o8v"
request logs
error logs
audit logs
security logs
```

Never:

- console.log in production

Use:

- Pino

---

## Enterprise-Level Scaling Pattern

Eventually split:

```txt id="4i4vcc"
auth-service
user-service
payment-service
notification-service
```

This modular monolith structure makes migration easy.

---

## Database Strategy

## Use Repository Pattern

Bad:

```txt id="w0mmlm"
Controller → Prisma
```

Good:

```txt id="y7f1yq"
Controller
   ↓
Service
   ↓
Repository
   ↓
Prisma
```

---

## Background Jobs

Separate async processing.

Example:

```txt id="mb6mff"
jobs/
 ├── email.job.ts
 ├── payment.job.ts
 └── cleanup.job.ts
```

Use:

- BullMQ
- Redis queues

---

## Testing Structure

```txt id="hr3jv5"
tests/
 ├── unit/
 ├── integration/
 └── e2e/
```

---

## Production Infrastructure

For enterprise systems:

```txt id="wkmbj4"
Docker
Kubernetes
Redis
PostgreSQL
Prometheus
Grafana
OpenTelemetry
```

---

## What I Would Avoid

Avoid:

- giant service files
- fat controllers
- direct ORM everywhere
- utility dumping ground
- circular dependencies
- global state
- magic abstractions

---

## My Preferred Architecture Style

For most scalable startups:

## → Modular Monolith

NOT microservices initially.

Why?

Microservices too early cause:

- DevOps complexity
- distributed debugging
- deployment pain
- team overhead

Start:

```txt id="17g4r8"
Well-structured monolith
```

Then split later if needed.

---

## Final Recommended Enterprise Structure

```txt id="5x6y0i"
src/
├── app/
├── config/
├── modules/
├── shared/
├── infrastructure/
├── jobs/
├── tests/
└── docs/
```

This structure scales from:

- startup
  to
- enterprise backend
  without becoming unmaintainable.

## package.json file

```json
{
	"name": "enterprise-backend",
	"version": "1.0.0",
	"description": "Scalable Express TypeScript Backend",
	"private": true,
	"license": "MIT",
	"engines": {
		"node": ">=22"
	},
	"scripts": {
		"dev": "tsx watch --clear-screen=false src/app/server.ts",
		"build": "tsc",
		"start": "node dist/app/server.js",
		"start:prod": "NODE_ENV=production node dist/app/server.js",

		"lint": "eslint .",
		"lint:fix": "eslint . --fix",

		"format": "prettier --write .",
		"format:check": "prettier --check .",

		"test": "vitest",
		"test:watch": "vitest --watch",
		"test:coverage": "vitest run --coverage",

		"prisma:init": "prisma init",
		"prisma:generate": "prisma generate",
		"prisma:migrate": "prisma migrate dev",
		"prisma:migrate:deploy": "prisma migrate deploy",
		"prisma:studio": "prisma studio",
		"prisma:reset": "prisma migrate reset",

		"docker:up": "docker compose up -d",
		"docker:down": "docker compose down",

		"prepare": "husky",

		"seed": "tsx prisma/seed.ts"
	},
	"dependencies": {
		"@opentelemetry/api": "^1.9.0",
		"@opentelemetry/auto-instrumentations-node": "^0.57.0",
		"@opentelemetry/exporter-trace-otlp-http": "^0.57.0",
		"@opentelemetry/resources": "^1.30.1",
		"@opentelemetry/sdk-node": "^0.57.0",

		"@prisma/client": "^6.8.2",

		"bcrypt": "^5.1.1",
		"compression": "^1.8.0",
		"cookie-parser": "^1.4.7",
		"cors": "^2.8.5",
		"dotenv": "^16.5.0",

		"express": "^5.1.0",
		"express-async-errors": "^3.1.1",
		"express-rate-limit": "^7.5.0",
		"helmet": "^8.1.0",

		"ioredis": "^5.6.1",

		"jsonwebtoken": "^9.0.2",

		"morgan": "^1.10.0",

		"pino": "^9.7.0",
		"pino-http": "^10.4.0",
		"pino-pretty": "^13.0.0",

		"uuid": "^11.1.0",

		"zod": "^3.25.28"
	},
	"devDependencies": {
		"@eslint/js": "^9.27.0",

		"@types/bcrypt": "^5.0.2",
		"@types/compression": "^1.7.5",
		"@types/cookie-parser": "^1.4.9",
		"@types/cors": "^2.8.17",
		"@types/express": "^5.0.1",
		"@types/jsonwebtoken": "^9.0.9",
		"@types/morgan": "^1.9.9",
		"@types/node": "^22.15.30",
		"@types/uuid": "^10.0.0",

		"@typescript-eslint/eslint-plugin": "^8.33.0",
		"@typescript-eslint/parser": "^8.33.0",

		"@vitest/coverage-v8": "^3.2.2",

		"eslint": "^9.27.0",
		"eslint-config-prettier": "^10.1.5",
		"eslint-plugin-import": "^2.31.0",

		"husky": "^9.1.7",

		"lint-staged": "^16.1.0",

		"prettier": "^3.5.3",

		"prisma": "^6.8.2",

		"supertest": "^7.1.1",

		"tsx": "^4.19.4",

		"typescript": "^5.8.3",

		"typescript-eslint": "^8.33.0",

		"vitest": "^3.2.2"
	},
	"lint-staged": {
		"*.{ts,tsx,js,json}": ["eslint --fix", "prettier --write"]
	}
}
```
