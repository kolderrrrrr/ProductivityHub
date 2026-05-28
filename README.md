# ProductivityHub

Modern fullstack productivity dashboard with notes, todos, calendar, day planner, habits, JWT auth, Prisma and PostgreSQL.

## Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios, Framer Motion, Lucide icons
- Backend: Node.js, Express.js, JWT, Prisma
- Database: PostgreSQL

## Run

```bash
npm run install:all
npm run dev
```

Client runs on `http://localhost:5173`, API on `http://localhost:4000`.

`npm run dev` starts PostgreSQL with Docker Compose, syncs the Prisma schema to the database and then runs the API and Vite client.

If you already run PostgreSQL locally without Docker, use:

```bash
npm run dev:local-db
```
