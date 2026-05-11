# MediSync DR-MR Connect

MediSync DR-MR Connect is a premium full-stack healthcare scheduling SaaS designed to bridge the gap between busy clinicians and pharmaceutical representatives. Built with clinical precision and modern web aesthetics.

## 🚀 Features

- **Role-Based Dashboards**: Tailored experiences for Doctors, Medical Representatives (MRs), and Administrators.
- **Smart Scheduling**: AI-driven slot allocation (Prototype logic) for efficient meeting requests.
- **Real-Time Analytics**: Visual trends and distribution charts using Recharts.
- **JWT Authentication**: Secure login system with role-based access control.
- **Responsive Design**: Premium UI built with React Bootstrap, Manrope/Inter typography, and Glassmorphism.
- **Clinical Workflow**: Request -> Approval -> Sync -> Meeting -> Insights.

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite), React Bootstrap, React Router DOM, Axios, Recharts, Framer Motion.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, BcryptJS.
- **Database**: MongoDB Atlas.

## 📂 Project Structure

```text
├── frontend/             # React application
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── context/      # Auth state management
│   │   ├── pages/        # Main route pages
│   │   └── styles/       # Global CSS and tokens
├── backend/              # Node.js Express server
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API endpoints
│   ├── middleware/       # Auth & Role verification
│   └── seed/             # Database seeding scripts
```

## 🚦 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (for production) or local MongoDB.

### 2. Backend Setup
1. `cd backend`
2. `npm install`
3. Create a `.env` file based on the example:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   ```
4. Seed the database: `node seed/seedData.js`
5. Start the server: `npm start` (or `npm run dev` with nodemon)

### 3. Frontend Setup
1. `cd frontend`
2. `npm install`
3. Start the dev server: `npm run dev`

## 🔑 Demo Credentials

- **Email**: `suhas.sutar@hotmail.com`
- **Password**: `123456`
- **Role**: Admin (Redirects to Admin Dashboard)

## 📄 License
© 2024 MediSync Connect. Clinical Precision in Motion.
