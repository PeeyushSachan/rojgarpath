# RojgarPath Server

This is the backend foundation for the CMS and database-backed architecture.

## Current status
- Express server scaffolded
- MySQL connection pool configured
- public API endpoints prepared
- no database tables created yet
- no public UI changes implemented

## Environment
Copy `.env.example` to `.env` and update the MySQL credentials before running the server.

## Run locally
```bash
npm install
cp .env.example .env
npm run dev
```

Then verify:
```bash
curl http://localhost:4000/health
```
