# AgriLink

AgriLink is a deployable student pilot for aggregating farmer demand for tractors, harvesters, sprayers and drone spraying services across Junnar and Ambegaon talukas in rural Pune district, Maharashtra.

## Problem summary

Farmers currently coordinate by phone calls and WhatsApp, which makes transparent pricing and scheduling difficult. Equipment owners are also unable to see demand clusters and may experience idle periods. AgriLink provides a shared demand board, provider matching, booking management and practical impact metrics.

## Features

- Role switching with React Context
- Farmer request form with validation
- Provider equipment CRUD and booking actions
- Demand clusters by village and service type
- Ranked matching with clear reasons
- Posted-rate references and impact metrics
- English, Marathi and Hindi natural-language request intake
- Loading, empty and error states for data views

## Local setup

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL`.
4. Run `npx prisma generate`, then `npx prisma migrate dev --name init`.
5. Run `npm run seed`.
6. Start the app with `npm run dev`.
7. Open `http://localhost:3000`.

For AI intake, set `OPENAI_API_KEY` in `.env.local`. Without a key, the assistant clearly reports that the service is not configured.

## Database

Prisma uses SQLite locally. The included schema models users, equipment, availability, requests and bookings. The seed script contains 15 providers and 30 sample farmer requests across five villages.

## Vercel deployment

Push the repository to GitHub, import it in Vercel, and add environment variables. SQLite is suitable for local/demo use; for durable multi-user Vercel storage, migrate the Prisma datasource to Supabase/PostgreSQL.

## Screenshots

> Screenshot placeholder: add a home-page screenshot here.

> Screenshot placeholder: add the demand board screenshot here.

> Screenshot placeholder: add the assistant screenshot here.

## Sample-data notice

Provider names, contact details and rates are illustrative. All UI rates are explicitly sample values.
