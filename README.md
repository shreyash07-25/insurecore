# InsureCore

A small insurance policy and claims app. Next.js (App Router, TypeScript, Tailwind) frontend and an Express backend with in-memory sample data (synthetic only, resets on restart).

## Run the backend (port 4000)
```
cd backend
npm install
npm start
```

## Run the frontend (port 3000)
```
cd frontend
npm install
npm run dev
```
Open http://localhost:3000. For a production build: `npm run build && npm start`.
The API address is set in `frontend/.env.local` (`NEXT_PUBLIC_API_URL`).

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/dashboard | Dashboard statistics and recent activity |
| GET | /api/policies | All policies (and the product list) |
| POST | /api/policies | Create a policy: `{ holderName, email, type }` |
| GET | /api/claims | All claims |

## Known limitations
- Data lives in memory and resets when the backend restarts.
- No authentication, so "My Policies" shows all issued policies.
- The products list is returned inside `GET /api/policies` so no fifth endpoint is needed.
- Claims are view-only.
