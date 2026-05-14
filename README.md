# MediSync DR-MR Connect

MediSync DR-MR Connect is a full-stack healthcare scheduling SaaS prototype for coordinating meetings between doctors and medical representatives. It includes role-based dashboards, appointment booking, doctor approval workflow, calendar scheduling, notifications, analytics, reports, settings, JWT login, and MongoDB Atlas-ready seed data.

## Demo Login

Email: `suhas.sutar@hotmail.com`

Password: `123456`

## Tech Stack

- Frontend: React.js, Vite, React Bootstrap, React Router DOM, Axios, Context API, Bootstrap Icons, Recharts
- Backend: Node.js, Express.js, JWT, Helmet, CORS, Morgan
- Database: MongoDB Atlas Free Tier with automatic seed data
- Free deployment: Vercel for frontend plus optional Vercel serverless API, Render for standalone backend

## Features

- Premium healthcare SaaS landing page
- Simple JWT login with persistence and protected routes
- Doctor dashboard with approvals, analytics cards, notifications, and visit history
- MR dashboard with appointment tracking, doctor slots, and product-note workflow
- Admin dashboard for users, doctors, MRs, appointments, and system metrics
- Appointment request lifecycle: create, approve, reject, complete, notify
- Calendar scheduling with drag-drop date movement
- Analytics with appointment trends, doctor performance, and MR statistics
- Reports with CSV export
- Profile management with image upload preview
- Dark mode, toasts, search, filters, loading states, and error handling

## Folder Structure

```txt
src/
  components/
  pages/
  layouts/
  services/
  context/
  routes/
  assets/
  hooks/
  utils/

server/
  config/
  controllers/
  middleware/
  models/
  routes/
  seed/
  utils/
  server.js
```

## Local Installation

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from the example:

```bash
cp .env.example .env
```

3. For quick local demo, you can leave `MONGODB_URI` empty. The API will use seeded in-memory data.

4. For MongoDB Atlas Free Tier, create a free cluster and set:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/medisync_dr_mr_connect?retryWrites=true&w=majority
JWT_SECRET=replace-with-a-long-random-secret
FRONTEND_URL=http://localhost:5173
VITE_API_URL=http://localhost:5000/api
```

5. Run frontend and backend together:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend health: `http://localhost:5000/api/health`

## API Documentation

All routes except login require `Authorization: Bearer <token>`.

### Auth

`POST /api/auth/login`

Body:

```json
{
  "email": "suhas.sutar@hotmail.com",
  "password": "123456"
}
```

### Doctors

`GET /api/doctors`

Returns seeded doctor profiles, specialties, hospitals, ratings, and slots.

### Appointments

`GET /api/appointments`

`POST /api/appointments`

```json
{
  "doctorId": "doc-or-mongodb-id",
  "medicalRepresentativeId": "mr-or-mongodb-id",
  "title": "Product discussion",
  "date": "2026-05-14",
  "slot": "09:30 AM",
  "purpose": "Clinical update",
  "productNotes": "Attach summary notes",
  "channel": "In-person",
  "priority": "High"
}
```

`PUT /api/appointments/:id`

```json
{
  "status": "approved"
}
```

Allowed statuses: `pending`, `approved`, `rejected`, `completed`.

### Notifications

`GET /api/notifications`

Returns role-aware notifications.

### Dashboard

`GET /api/dashboard/stats`

Returns totals, approval rate, chart data, doctor performance, and MR statistics.

### Admin Helpers

`GET /api/admin/users`

`GET /api/admin/medical-representatives`

### Reports

`GET /api/reports`

Returns generated report cards for dashboard export views.

## Deployment

### Backend on Render Free

1. Push the repository to GitHub.
2. Create a new Render Web Service from the repository.
3. Use:
   - Build command: `npm install`
   - Start command: `npm run server`
4. Add environment variables:
   - `NODE_ENV=production`
   - `JWT_SECRET=<long-random-secret>`
   - `MONGODB_URI=<MongoDB Atlas connection string>`
   - `FRONTEND_URL=<your Vercel frontend URL>`
5. Deploy and copy the Render API URL.

### Full App on Vercel Free

This repository includes `api/index.js`, which wraps the Express app as a Vercel serverless function. That means Vercel can serve the React frontend and the `/api/*` backend routes from the same domain.

1. Import the same GitHub repository in Vercel.
2. Framework preset: Vite.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Optional: add `MONGODB_URI` and `JWT_SECRET` in Vercel Environment Variables for persistent production data. Without `MONGODB_URI`, the live app uses seeded demo data.
6. If using a separate Render backend instead of Vercel serverless API, add:

```env
VITE_API_URL=https://your-render-service.onrender.com/api
```

7. Deploy and test login plus appointment booking.

## GitHub Repository

Target repository:

`https://github.com/SuhasSutar/MediSync-DR-MR-Connect.git`

## Production Notes

- The in-memory fallback is only for local demos without Atlas credentials.
- Set `MONGODB_URI` in Render for persistent production data.
- Set a strong `JWT_SECRET` in production.
- Update `FRONTEND_URL` after Vercel deployment to avoid CORS errors.
