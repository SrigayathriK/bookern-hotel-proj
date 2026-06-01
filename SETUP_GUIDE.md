# 🏨 Bookern — Complete Setup & Deployment Guide

---

## 📁 Project Structure

```
bookern-complete/
├── backend/                   ← Node.js + Express + TypeScript
│   ├── src/
│   │   ├── index.ts           ← Server entry point
│   │   ├── middleware/
│   │   │   ├── auth.ts        ← JWT auth middleware
│   │   │   └── admin.ts       ← Admin role middleware
│   │   ├── models/
│   │   │   ├── user.ts        ← User model
│   │   │   └── hotel.ts       ← Hotel model (with bookings + reviews)
│   │   ├── routes/
│   │   │   ├── auth.ts        ← /api/auth (signup, signin, signout, validate)
│   │   │   ├── users.ts       ← /api/users (profile CRUD)
│   │   │   ├── hotels.ts      ← /api/hotels (public: search, detail, book, review)
│   │   │   ├── my-hotels.ts   ← /api/my-hotels (hotel owner CRUD)
│   │   │   ├── my-bookings.ts ← /api/my-bookings (user bookings + cancel)
│   │   │   └── admin.ts       ← /api/admin (dashboard stats, manage all)
│   │   ├── shared/types.ts
│   │   └── utils/email.ts     ← Nodemailer email notifications
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                  ← React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── api/               ← All API call functions
│   │   ├── components/        ← Reusable UI components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── HotelCard.tsx
│   │   │   ├── StarRating.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Chatbot.tsx    ← AI chatbot (Claude-powered)
│   │   │   ├── Pagination.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── Filter*.tsx
│   │   ├── context/
│   │   │   ├── AppContext.tsx  ← Auth state & toast
│   │   │   └── SearchContext.tsx
│   │   ├── forms/ManageHotelForm/
│   │   ├── layout/Layout.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Search.tsx
│   │   │   ├── Detail.tsx
│   │   │   ├── Booking.tsx
│   │   │   ├── MyBookings.tsx
│   │   │   ├── MyHotels.tsx
│   │   │   ├── AddHotel.tsx
│   │   │   ├── EditHotel.tsx
│   │   │   ├── AdminDashboard.tsx
│   │   │   └── NotFound.tsx
│   │   └── App.tsx
│   ├── .env.example
│   └── package.json
│
└── package.json               ← Root: run both together
```

---

## ✅ STEP 1 — Prerequisites

Make sure these are installed on your system:

| Tool | Version | Install |
|------|---------|---------|
| Node.js | v18+ | https://nodejs.org |
| npm | v9+ | Comes with Node.js |
| Git | any | https://git-scm.com |

---

## ✅ STEP 2 — MongoDB Atlas Setup (FREE, replaces local MongoDB)

1. Go to **https://cloud.mongodb.com** and create a free account
2. Click **"Build a Database"** → Choose **"Free (M0)"** tier
3. Choose a cloud provider (AWS/Google) and region nearest to you
4. Set **username** and **password** (save these!)
5. Under **"Network Access"**, click **"Add IP Address"** → **"Allow Access from Anywhere"** (0.0.0.0/0)
6. Click **"Connect"** → **"Connect your application"**
7. Copy the connection string. It looks like:
   ```
   mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
8. Replace `<password>` with your actual password and add your DB name:
   ```
   mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/bookern?retryWrites=true&w=majority
   ```

---

## ✅ STEP 3 — Cloudinary Setup (FREE image hosting)

1. Go to **https://cloudinary.com** and sign up free
2. After login, go to **Dashboard**
3. Copy your:
   - **Cloud Name**
   - **API Key**
   - **API Secret**

---

## ✅ STEP 4 — Gmail App Password (for email notifications)

1. Enable **2-Step Verification** on your Gmail account at https://myaccount.google.com
2. Go to **Security** → **App Passwords**
3. Create an app password for "Mail" on "Other device" → name it "Bookern"
4. Copy the 16-character password (e.g. `abcd efgh ijkl mnop`)

> ⚠️ If you skip email setup, the app still works — email notifications are optional.

---

## ✅ STEP 5 — Configure Environment Files

### Backend `.env` file
Create `/bookern-complete/backend/.env` (copy from `.env.example`):

```env
MONGO_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/bookern?retryWrites=true&w=majority

JWT_SECRET_KEY=mySuper$ecretJWT_Key_2025_ChangeThis!

PORT=7000

FRONTEND_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

EMAIL_USER=yourgmail@gmail.com
EMAIL_PASS=abcdefghijklmnop
```

### Frontend `.env` file
Create `/bookern-complete/frontend/.env`:

```env
VITE_BACKEND_URL=http://localhost:7000
```

> In production, change `VITE_BACKEND_URL` to your deployed backend URL.

---

## ✅ STEP 6 — Create Admin User

After starting the app, register normally via the website. Then in MongoDB Atlas:

1. Go to **Atlas** → **Browse Collections** → `bookern` → `users`
2. Find your user document
3. Click **Edit** and change `"role": "user"` to `"role": "admin"`
4. Save

Now when you log in, you'll see the **Admin Dashboard** link in the header.

---

## ✅ STEP 7 — Install & Run Locally

Open a terminal and run these commands:

```bash
# Navigate to project root
cd bookern-complete

# Install all dependencies (root + backend + frontend)
npm run install-all

# Run both backend and frontend together
npm run dev
```

This starts:
- **Backend**: http://localhost:7000
- **Frontend**: http://localhost:5173

Open your browser at **http://localhost:5173** 🎉

### OR run them separately:

**Terminal 1 — Backend:**
```bash
cd bookern-complete/backend
npm install
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd bookern-complete/frontend
npm install
npm run dev
```

---

## 🌐 DEPLOYMENT GUIDE

### Option A — Render (Recommended, Free)

#### Deploy Backend to Render:
1. Push your project to **GitHub**
2. Go to **https://render.com** → New → **Web Service**
3. Connect your GitHub repo
4. Set:
   - **Name**: `bookern-backend`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `node dist/index.js`
5. Under **Environment Variables**, add all your `.env` values
6. Also add: `NODE_ENV=production`
7. Deploy! Copy the URL (e.g. `https://bookern-backend.onrender.com`)

#### Deploy Frontend to Render (or Vercel/Netlify):
1. New → **Static Site**
2. Set:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
3. Add Environment Variable:
   - `VITE_BACKEND_URL=https://bookern-backend.onrender.com`
4. Deploy!

---

### Option B — Vercel (Frontend) + Render (Backend)

**Backend on Render** (same as above)

**Frontend on Vercel:**
1. Go to **https://vercel.com** → New Project
2. Import your GitHub repo
3. Set:
   - **Root Directory**: `frontend`
   - **Framework**: Vite
4. Add Environment Variable: `VITE_BACKEND_URL=https://your-backend.onrender.com`
5. Deploy!

---

### Option C — Railway (Full-stack on one platform)

1. Go to **https://railway.app**
2. New Project → Deploy from GitHub
3. Add two services: backend and frontend
4. Set environment variables for each
5. Railway handles everything automatically

---

## 🔐 CORS Fix for Production

In `backend/src/index.ts`, add your frontend production URL to `allowedOrigins`:

```typescript
const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:5173",
  "http://localhost:5173",
  "https://your-frontend.vercel.app",   // ← Add this
  "https://your-frontend.onrender.com", // ← Add this
];
```

---

## ✨ Features Included

| Feature | Status |
|---------|--------|
| User Registration & Login | ✅ |
| JWT Authentication (cookies) | ✅ |
| Hotel Search with Filters | ✅ |
| Hotel Detail Page | ✅ |
| Hotel Booking System | ✅ |
| Booking Cancellation | ✅ |
| Review & Rating System | ✅ |
| Email Notifications (Nodemailer) | ✅ |
| Image Upload (Cloudinary) | ✅ |
| Hotel Management (CRUD) | ✅ |
| Admin Dashboard | ✅ |
| Room Availability Check | ✅ |
| AI Chatbot (Claude-powered) | ✅ |
| Responsive Mobile Design | ✅ |
| MongoDB Atlas (cloud DB) | ✅ |
| Protected Routes | ✅ |
| Toast Notifications | ✅ |

---

## 🐛 Common Issues & Fixes

### "CORS error" in browser
→ Make sure `FRONTEND_URL` in backend `.env` matches exactly where your frontend is running (including port).

### "Cannot connect to MongoDB"
→ Double-check your Atlas URI. Make sure you replaced `<password>` and added your DB name (`/bookern`). Also check that your IP is whitelisted in Atlas Network Access.

### "Cloudinary upload fails"
→ Verify all three Cloudinary env vars (CLOUD_NAME, API_KEY, API_SECRET) are set correctly.

### "Email not sending"
→ Make sure 2-Step Verification is on and you're using an **App Password**, not your Gmail login password.

### "Cannot find module" TypeScript errors
→ Run `npm install` inside the `backend` folder again, then `npm run dev`.

### Frontend not connecting to backend
→ Make sure `VITE_BACKEND_URL` in `frontend/.env` points to the correct backend URL/port.

---

## 🚀 Quick Start Checklist

- [ ] Node.js 18+ installed
- [ ] MongoDB Atlas cluster created + URI copied
- [ ] Cloudinary account created + credentials copied
- [ ] Gmail App Password generated (optional)
- [ ] `backend/.env` file created with all values
- [ ] `frontend/.env` file created with `VITE_BACKEND_URL`
- [ ] `npm run install-all` completed successfully
- [ ] `npm run dev` running
- [ ] App opens at http://localhost:5173
- [ ] Register account and verify login works
- [ ] Promote yourself to admin in MongoDB Atlas
- [ ] Admin Dashboard accessible at /admin

---

*Built with React, Node.js, Express, MongoDB Atlas, Tailwind CSS, and Claude AI*
