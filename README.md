# MN Agency

Welcome to the full-stack MERN platform built for the MN Talent Agency!

## Features
- Dynamic CMS targeting independent MongoDB schemas for Hosts, Services, React Plans, and Meetups.
- Robust React frontend adopting standard 16px-20px strict aesthetic Tailwind UI principles.
- End-to-end encrypted Admin JWT authentication gating destructive route capabilities natively.
- Automated API integrations binding Cloudinary image uploading frameworks.
- Global messaging endpoints resolving securely into the CMS CRM!

## Running Local Environment

1. Ensure **MongoDB** is currently running effectively natively on `mongodb://localhost:27017` or securely swap your `MONGODB_URI` string found within `backend/.env` towards a live cluster network like *MongoDB Atlas*.

2. Open two terminal instances separately targeting your core folders:

**Backend Server Shell:**
```bash
cd backend
npm run dev
```

**Frontend React DOM Pipeline:**
```bash
cd frontend
npm run dev
```

## Creating Your First Admin Account

By default, everything behind the `/admin` navigation block requires heavy internal JWT security keys. If no admins exist natively, you won't be able to log in securely!

You can manually construct your baseline first user account securely using Postman or ThunderClient right over this endpoint conditionally created just for setup:

`POST http://localhost:5000/api/auth/register`

Provide a simple JSON raw body dynamically:
```json
{
    "name": "Super Admin",
    "email": "admin@mnagency.com",
    "password": "SecurePassword123"
}
```

(The network hashes this perfectly via `bcrypt` natively into the MongoDB!)

After registration, return towards `http://localhost:5174/admin/login` engaging standard operations effortlessly using your new credentials. 

*(We recommend commenting out `registerAdmin` inside `authRoutes.js` securely following production drops.)*
