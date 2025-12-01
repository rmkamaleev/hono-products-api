# hono-products-api
Hono.js + TS API serving multiple endpoints for managing products

## Prerequisites

- Node.js >= 20.x
- npm >= 9.x
- Docker и Docker Compose
- .env file with the DB credentials
- Make sure to have `seeds.sql` file saved in the `/db` directory

## Quick start

1. Start Postgres and Redis (the DB will be seeded automatically):
```bash
docker-compose up -d
```

2. Install deps:
```bash
npm install
```

3. Start server:
```bash
npm run build
npm run start
```