<div align="center">

<img src="images/depi-logo.jpg" alt="Digital Egypt Pioneers (DEPI)" height="90">
&nbsp;&nbsp;&nbsp;&nbsp;
<img src="ilearn-logo.jpg" alt="iLearn Academy" height="90">

### Digital Egypt Pioneers Initiative (DEPI) · iLearn Academy

**Trainer:** Ahmed El Asmar

**Team:** Mohamed Khamis · Mohamed Elemary · Hassan Tofaha · Mostafa Ramy · Ahmed Shetaya

---

![Maharty — Local Services Platform](images/banner.png)

# Maharty (مهارتي) — Local Services Platform

**A marketplace that connects customers with trusted local professionals — plumbing, electricity, carpentry, cooling, painting and more.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT_Cookies-000000?logo=jsonwebtokens&logoColor=white)

DEPI Graduation Project · Digital Egypt Pioneers Initiative

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Authentication Flow](#authentication-flow)
- [API Reference](#api-reference)
- [Data Models](#data-models)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Team & Contributions](#team--contributions)
- [Design → Implementation](#design--implementation)
- [Roadmap](#roadmap)
- [License](#license)

---

## Overview

**Maharty** is a full-stack local services marketplace built as a DEPI graduation project. Customers post service requests (with a photo, budget, date, time and location); verified professionals browse nearby orders, submit quotes with pricing, schedule and warranty; and an admin team oversees users, orders and disputes from a dedicated dashboard.

The interface is a fully **Arabic RTL** experience built around three roles:

| Role | What they do |
|---|---|
| **Customer** | Browses service categories, posts a service request, receives and compares quotes |
| **Professional (Provider)** | Browses open orders, submits quotes, manages fixed services and a portfolio, tracks wallet & stats |
| **Admin** | Monitors platform stats, manages users, resolves disputes |

The core promise: **choose a service → pick a verified, rated professional → get the job done with protected payment and a 30-day warranty.**

## Key Features

- 🔍 **Service discovery** — 9 home-service categories (plumbing, electricity, carpentry, painting, cooling, home appliances, cleaning, metalwork, tiling) with search
- 📝 **Service requests** — request creation supported by the API (photo upload, category, budget, date/time, location); customer form is the next wiring milestone
- 💼 **Professional workspace** — browse orders with tabs & filters (urgent, nearby, by category), wallet balance, weekly earnings, ratings and acceptance stats
- 💬 **Quote submission** — price, schedule, message and warranty terms, with an order summary and payment-protection panel
- 🛠️ **Manage fixed services** — professionals publish priced, ready-to-book services with bookings & earnings stats
- 🖼️ **Portfolio** — professionals showcase past work with project galleries and before/after comparisons
- 🧭 **Customer control panel** — request, quote and spending overview for logged-in customers
- 🛡️ **Admin dashboard** — platform statistics, charts and live user management
- 🔐 **Secure auth** — bcrypt password hashing + JWT stored in an HttpOnly cookie (no token ever exposed to frontend JavaScript)
- 🌐 **Arabic-first RTL UI** — Rubik/Changa typography, fully right-to-left layout

## Screenshots

> The platform was designed as **20 screens across 5 task frames** (see the [Maharty Figma file](https://www.figma.com/design/2qcGR9TnlpOdd7XkpPZuRE/Maharty) and the [Stitch project](https://stitch.google.com/projects/11104094969662591035)). The four main screens below are captured from the Stitch design; the task map summarizes how each designed screen maps to the current build.

![Design tasks & implementation status](images/design-tasks.png)

### Home — hero, service search & categories

![Home](images/home.png)

### Sign in & create account

![Login](images/login.png)

### Explore services — filters & provider cards

![Services](images/services.png)

### Create a service request — 3-step form with live summary

![Request a service](images/request-service.png)

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, React Router 7, Tailwind CSS 4, React Icons |
| **Backend** | Node.js, Express 5, cookie-parser, CORS, Multer (file uploads) |
| **Database** | MongoDB with Mongoose 9 |
| **Authentication** | JWT (`jsonwebtoken`) in HttpOnly cookies, bcryptjs password hashing |
| **Design** | Figma — [Maharty design file](https://www.figma.com/design/2qcGR9TnlpOdd7XkpPZuRE/Maharty) |

## Architecture

![System Architecture](images/architecture.png)

The app is a classic three-tier MERN-style architecture:

- **Client** — a React SPA (Vite dev server on `localhost:5173`) that talks to the API with `fetch` and `credentials: 'include'` so the auth cookie travels with every request.
- **API** — an Express 5 REST API (`localhost:3000`) with cookie-based auth middleware, CORS restricted to the frontend origin, and Multer handling service-photo uploads (max 5 MB) into `backend/uploads/`.
- **Database** — MongoDB via Mongoose with users, services, offers, bookings, portfolios, fixed services, reviews and disputes.

## Authentication Flow

![Authentication Flow](images/auth-flow.png)

1. `POST /api/user/login` verifies the password against the stored bcrypt hash.
2. The server signs a JWT (1-day expiry) and sets it as an **HttpOnly cookie** named `token`.
3. On app load, the SPA calls `GET /api/me` to restore the session and render the logged-in UI.
4. Protected routes pass through auth middleware that reads the cookie — missing or invalid tokens return `401`.
5. `GET /api/user/logout` clears the cookie.

There is intentionally **no `Authorization: Bearer` header** — auth is cookie-only, which keeps the token out of reach of frontend JavaScript.

## API Reference

Base URL: `http://localhost:3000`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/user/register` | — | Create a new user (fname, lname, phone, city, email, bdate, password, role) |
| `POST` | `/api/user/login` | — | Log in; sets the `token` HttpOnly cookie |
| `GET` | `/api/me` | 🍪 cookie | Get the currently logged-in user |
| `GET` | `/api/getusers` | 🍪 cookie | List all users (admin dashboard) |
| `GET` | `/api/user/logout` | — | Log out; clears the cookie |
| `POST` | `/api/services/post` | — | Create a service request (`multipart/form-data` with image) |
| `GET` | `/api/services/get` | — | List all service requests |
| `GET` | `/api/services/getbyuser/:id` | — | List service requests of one user |

**Example — create a service request:**

```bash
curl -X POST http://localhost:3000/api/services/post \
  -F "image=@photo.jpg" \
  -F "requesterId=<user-id>" \
  -F "title=Fix kitchen sink" \
  -F "category=plumbing" \
  -F "description=Leaking pipe under the sink" \
  -F "budget=500" \
  -F "date=2026-12-20" \
  -F "time=10:00" \
  -F "location=Cairo"
```

Service categories: `plumbing` · `electricity` · `cooling` · `carpentry` · `paint` · `devices`

## Data Models

**User** (`mahartyuser`)

| Field | Type | Notes |
|---|---|---|
| `fname`, `lname` | String | required |
| `phone`, `city` | String | required |
| `email` | String | required, unique |
| `bdate` | Date | required |
| `password` | String | bcrypt hash |
| `role` | String | `customer` (default) · `provider` · `admin` |

**Service** (`Mahartyservices`)

| Field | Type | Notes |
|---|---|---|
| `requesterId` | String | the requesting user's `_id` |
| `title`, `description` | String | required |
| `category` | String | fixed enum (see above) |
| `image` | String | uploaded file path |
| `budget` | String | required |
| `date`, `time`, `location` | Date / String | required |
| `isPublished` | Boolean | optional |

## Project Structure

```
Local-Services-Platform/
├── backend/                  # Express API (Node.js)
│   ├── server.js             # routes, auth middleware, uploads
│   ├── db/
│   │   └── db.js             # MongoDB connection + Mongoose models
│   └── package.json
└── frontend/                 # React SPA (Vite)
    ├── index.html            # Arabic RTL shell (Rubik / Changa fonts)
    └── src/
        ├── App.jsx           # routes + session restore (/api/me)
        ├── layout/           # Header, Footer
        ├── pages/            # home, login, signup, browse-orders,
        │                     # submit-quote, manage-services, portfolio,
        │                     # admin dashboard / users / disputes
        ├── components/       # home, browse-orders, submit-quote,
        │                     # manage-services, portfolio, dashboard,
        │                     # users, tuffaha_components (control panel)
        ├── data/             # categories, steps, orders, portfolio data
        └── services/         # API service layer
```

## Getting Started

### Prerequisites

- Node.js 24 LTS
- MongoDB Atlas or a local replica set. Booking changes and seeding use transactions.

### 1. Backend

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env`. Set a unique JWT secret and your own database credentials. Keep this file private.

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/maharty
PORT=3000
JWT_SECRET=<a-long-random-secret>
DEMO_PASSWORD=<demo-only-password>
```

```bash
npm run seed     # optional, only on a private demo database
npm start        # API on http://localhost:3000
```

Seed accounts use admin, provider1, provider2, customer1 and customer2 at `@maharty.test` with the configured demo password. Seeding skips existing demo accounts. Payments and provider verification are simulated.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev      # app on http://localhost:5173
```

Open <http://localhost:5173>, create an account, and start exploring. The frontend sends credentialed requests to `http://localhost:3000`, so keep both servers running.

## Team & Contributions

The project was designed in Figma as **5 task frames (20 screens)**, each assigned to a team member, then implemented task by task. Trainer: **Ahmed El Asmar**.

| Member | Figma task | Designed screens | Implemented contributions |
|---|---|---|---|
| **Mohamed Khamis** | **Task 1 — Discovery & trust** | 1.1 Home · 1.2 Explore services · 1.3 Professional profile · 1.4 Ratings & reviews | Home page (banner, search, 9 service categories, how-it-works) and the discovery experience merged into it; ratings surfaced on order cards and pro stats. Repository owner. |
| **Mohamed Elemary** | **Task 2 — Accounts & onboarding** + **entire backend** | 2.1 Sign in & create account · 2.2 Professional setup & verification · 2.3 Customer profile | Built the **complete backend**: Express 5 API, MongoDB/Mongoose models (User & Service), JWT-in-HttpOnly-cookie auth with bcrypt hashing, auth middleware, Multer image uploads, CORS, and all 8 REST endpoints. On the frontend, built and wired the **login & signup pages** (customer/worker role toggle) and the app-wide session restore (`/api/me`) to the live API. |
| **Hassan Tofaha** | **Task 3 — Customer requests & booking** | 3.1 Customer dashboard · 3.2 Create maintenance request · 3.3 My requests · 3.4 Request details & offers · 3.5 Compare quotes · 3.6 Booking confirmation & payment | Built the **customer control panel** (`tuffaha_components/control-panal`): dashboard banner and stat cards (open/active requests, completed jobs, pending quotes, total maintenance spending) — the landing experience for logged-in customers. |
| **Mostafa Ramy** | **Task 4 — Professional workspace** | 4.1 Browse available requests · 4.2 Submit a quote & appointment · 4.3 Manage fixed services · 4.4 Manage portfolio | Built the full professional workspace: **browse orders** (tabs, filters, order cards, wallet & pro stats), **submit quote** (price, schedule, message, warranty, payment-protection panel), **manage fixed services** (priced services with local CRUD, bookings & earnings stats), and **portfolio** (filters, project galleries, before/after uploads). |
| **Ahmed Shetaya** | **Task 5 — Administration & moderation** | 5.1 Admin dashboard · 5.2 Manage users & professionals · 5.3 Disputes & reports | Built the **admin area**: dashboard with platform stats, charts and recent orders; **user management** page wired to the live `/api/getusers` endpoint with view/edit modals; disputes section scaffolded. |

> Task ownership follows the "assigned to" labels in the team's [Figma design file](https://www.figma.com/design/2qcGR9TnlpOdd7XkpPZuRE/Maharty).

## Design → Implementation

The Figma design covers the full marketplace journey. During implementation the team adapted parts of it — this section focuses on **what changed and why the built version looks the way it does**, task by task. Where a screen matches the design, that's noted briefly.

![Design tasks vs implementation status](images/design-tasks.png)

### What changed most

**1. Home became login-first (Task 1).** The design treats discovery as public browsing. In the build, the home page (banner, categories, how-it-works) renders only for logged-in users; guests see a "not logged in" state. This keeps the demo focused on the authenticated experience, at the cost of public browsing — restoring a public home is on the roadmap.

**2. Explore, profile and reviews were folded into existing screens (Task 1).** Instead of separate routes, Explore services (1.2) lives inside Home as the categories section + search bar; the Professional profile (1.3) is served by the Portfolio page and the pro mini-card inside Submit Quote; Ratings & reviews (1.4) appear as rating displays on order cards and pro stats, without a dedicated reviews page or review submission yet.

**3. Professional verification was simplified to role selection (Task 2).** The design's setup & verification flow (2.2) became a customer/worker role toggle at signup, with a verification badge in the UI. Real identity/document verification is not implemented in the backend yet — accounts are created directly with bcrypt-hashed passwords and the chosen role. The customer profile (2.3) is partially realized through session restore (`/api/me`), the header identity, and the dashboard banner; there is no profile-editing page yet.

**4. The customer booking journey is dashboard-first, API-ready (Task 3).** The customer dashboard (3.1) is built as the control panel with request/quote/spending stat cards, currently on static data. The rest of the designed journey — create request (3.2), my requests (3.3), request details & offers (3.4), compare quotes (3.5), booking & payment (3.6) — is **designed but not yet built as pages**. The backend already supports the first step (`POST /api/services/post` with photo upload, `GET /api/services/getbyuser/:id`), so wiring the create-request form and "my requests" list is the natural next milestone. Payment exists today only as trust copy (payment-protection panel, "secure payment" notes) — no checkout or escrow flow yet.

**5. The professional workspace runs on sample data, by design (Task 4).** Browse requests, submit quote, fixed services and portfolio are fully built UIs, but they read from local data files (`data/orders.js`, `data/fixedServices.js`, `data/portfolio.js`) — the code itself notes this is "until we connect it to the backend". Quote submission is client-side only (no offers endpoint yet), and fixed-services CRUD is local-state with computed bookings/earnings. The screens match the design closely; the remaining work is data wiring, not UI.

**6. Admin is live for users, stubbed for disputes (Task 5).** The dashboard (5.1) is built with stats/charts on static data. User management (5.2) is the most connected admin screen — it fetches real users from `/api/getusers` (with static fallback data for the table extras). Disputes & reports (5.3) exists as a route with an empty placeholder page, awaiting the disputes workflow and its backend.

**7. Localization moved from Saudi placeholders to Egypt — partially.** The design's sample content used Saudi riyals and Riyadh. The build switched currency to **Egyptian pounds (ج.م)**, the home search placeholder to **Damietta**, and signup phone format to **+20**. Some placeholder content still carries the original Saudi flavor (Riyadh neighborhood names in sample orders/portfolio, a +966 hint on the login field, a Nafath verification badge) — these are sample-data leftovers to clean up as real data replaces them.

**8. Data wiring is auth-first.** Only authentication (login, signup, session restore) and admin user listing call the live API today; everything else runs on structured sample data that mirrors the API shapes. The placeholder `services/api.js` (pointing at JSONPlaceholder) is unused — pages call the backend directly with `fetch` and credentials.

### Screen-by-screen status

| Screen | Status in build |
|---|---|
| 1.1 Home | ✅ Built — **changed:** login-gated instead of public |
| 1.2 Explore services | 🔀 Merged into Home (categories + search) |
| 1.3 Professional profile | 🔀 Served by Portfolio + pro mini-card |
| 1.4 Ratings & reviews | 🟡 Ratings displayed; no reviews page/submission |
| 2.1 Sign in & create account | ✅ Built & wired to live API (role toggle) |
| 2.2 Professional setup & verification | 🟡 Simplified to role selection; no real verification |
| 2.3 Customer profile | 🟡 Session + identity shown; no profile editing |
| 3.1 Customer dashboard | ✅ Built (control panel, static data) |
| 3.2 Create maintenance request | 🟡 Backend endpoint ready; no frontend form |
| 3.3 My requests | ⏳ Designed, not built (endpoint ready) |
| 3.4 Request details & offers | ⏳ Designed, not built |
| 3.5 Compare quotes | ⏳ Designed, not built |
| 3.6 Booking confirmation & payment | ⏳ Designed, not built (trust copy only) |
| 4.1 Browse available requests | ✅ Built (sample data) |
| 4.2 Submit a quote & appointment | ✅ Built UI (client-side only) |
| 4.3 Manage fixed services | ✅ Built (local-state CRUD + stats) |
| 4.4 Manage portfolio | ✅ Built (sample data) |
| 5.1 Admin dashboard | ✅ Built (static stats/charts) |
| 5.2 Manage users & professionals | ✅ Built & wired to live API |
| 5.3 Disputes & reports | ⏳ Route scaffolded, page pending |

## Roadmap

- [ ] Wire the customer journey: create-request form → my requests → incoming offers → compare quotes (backend request endpoints already exist)
- [ ] Provider offers & booking lifecycle endpoints (accept / complete / cancel) and connect Submit Quote to them
- [ ] Booking confirmation & online payment with escrow release
- [ ] Connect Browse Orders, Fixed Services and Portfolio to the live API (replace sample data files)
- [ ] Public (guest) home browsing + dedicated Explore page and professional profile pages
- [ ] Ratings & reviews after job completion
- [ ] Real professional verification (documents/identity) and customer profile editing
- [ ] Disputes & reports workflow (page + backend) and admin role enforcement on user-management endpoints
- [ ] Serve uploaded images statically and display them in order cards
- [ ] Finish localization cleanup (replace remaining Saudi placeholder content with Egyptian data)
- [ ] Real-time notifications for new quotes
- [ ] Move all secrets to environment variables and add request validation

## License

This project was developed as a **DEPI graduation project** for educational purposes. All rights reserved by the project team.
