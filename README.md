# Neighbourhood OS — Repo-Ready MVP

Multi-tenant community and civic platform structured across three layers:
- **Layer 1: Apartment OS** — Association profile, buildings/blocks/units, resident registry & CSV import, issue tickets & lifecycle updates, notices, polls, maintenance/expense ledger, and documents.
- **Layer 2: Community OS** — Local directory, services, and resident exchange boundaries.
- **Layer 3: Civic OS** — Ward/jurisdiction issue tracking, duplicate aggregation, and privacy-preserving public reporting.

## Workspace Policy
This repository starts with **zero pre-populated test or mock data** so your team can enter live association records or import your own JSON/CSV data directly.

## Repository Layout
- `frontend/index.html` — Self-contained interactive MVP web build with intro screen, 5-step tutorial, bilingual `EN / தமிழ்` toggle, and JSON export/import.
- `frontend/src/types.ts` — TypeScript domain models for organisations, units, residents, issues, notices, polls, transactions, and documents.
- `frontend/src/App.tsx` — React + TypeScript component scaffold for the blank-slate MVP.
- `backend/src/schema.sql` — PostgreSQL + PostGIS starting relational schema with tenant and visibility scoping.
- `backend/src/routes.ts` — Versioned `/api/v1/` REST API route definitions.
