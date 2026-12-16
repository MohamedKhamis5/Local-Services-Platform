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

[دليل المطوّرين للمناقشة · PDF](docs/Maharty-Developer-Guide-AR.pdf) · [Getting started](#getting-started) · [Booking flow](#booking-flow) · [Routes and permissions](ROUTES.md) · [Design references](#design-references) · [Team](#team)

## Overview

Maharty is an Arabic, right-to-left marketplace for home services in Egypt. Customers can book a published service at a fixed price or post a request and compare offers. The six categories are plumbing, electrical work, cooling, carpentry, painting and home appliances. Prices are in Egyptian pounds (EGP).

## Accounts and navigation

Visitors can [explore services](http://localhost:5173/services), filter by specialty, city and budget, and read provider profiles, portfolios and reviews. The theme switch saves the light or dark preference in the browser.

Registration signs the user in automatically. The app restores the session on refresh and opens the workspace for the account's role.

| Account | Landing page | What the account can do |
| --- | --- | --- |
| Customer | `/dashboard` | Create requests, review offers, manage bookings, track spending and rate completed work |
| New provider | `/provider-setup` | Enter profession, service area, experience and bio before browsing requests |
| Provider with a profession | `/browse-orders` | Filter requests, ask questions, submit quotes, publish fixed services and portfolio projects, and track earnings |
| Administrator | `/admin` | Review platform metrics and orders, manage accounts, approve professional profiles and resolve disputes |

## Booking flow

1. **Request quotes** — The customer enters a title and category, adds a description and optional photo, then sets the budget, date, time and location. Providers can ask questions and send offers. Accepting one offer rejects competing pending offers and creates a booking.
2. **Or book directly** — The customer opens a provider profile, chooses an active fixed-price service, and supplies an address and appointment. This creates a booking without a public request.
3. **Settle in cash** — After the work, the customer pays the provider in person and reports payment. The provider confirms receipt. The payment state moves from `pending` to `reported` to `paid`. The platform records these confirmations and does not transfer funds.
4. **Complete and review** — The customer marks the job complete and can submit one rating and comment per booking. Completed, paid jobs count toward provider earnings.

Either party can cancel before payment is reported or raise a dispute from the booking page. Open `/notifications` for messages and account updates. Use the refresh button to check for changes.

## Getting started

Use Node.js 24 LTS, npm and MongoDB Atlas or a local MongoDB replica set. Booking operations use transactions, so a standalone MongoDB server is insufficient. Start both terminals in the repository root.

### 1. Configure the API

In PowerShell, install dependencies and create the environment file only if it is missing.

```powershell
Set-Location backend
npm install
if (!(Test-Path .env)) { Copy-Item .env.example .env }
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Set the following values in `backend/.env`. Use the generated string for a new JWT secret. Keep existing credentials private and never commit the file.

| Variable | Value |
| --- | --- |
| `MONGO_URI` | Your Atlas connection string including the database name, or a replica set URI such as `mongodb://127.0.0.1:27017/maharty?replicaSet=rs0` |
| `JWT_SECRET` | A private random string for signing session tokens |
| `PORT` | `3000` by default |

Normal use starts with real registrations. Leave `DEMO_PASSWORD` empty and skip seeding. An empty database will have no provider listings until providers complete their profiles and publish services.

```powershell
npm start
```

Wait for `Maharty ready`. To check the API, open [the public providers endpoint](http://localhost:3000/api/providers). An empty array is a valid response.

### 2. Run the frontend

In the second terminal, run the following commands.

```powershell
Set-Location frontend
npm install
npm run dev
```

Open [Maharty](http://localhost:5173) and [create an account](http://localhost:5173/signup). Use `localhost` consistently. The API allows credentialed requests from `http://localhost:5173`. If the API port changes, set `VITE_API_URL` in `frontend/.env.local` to the new API origin and restart Vite.

### 3. Appoint the first administrator

Public signup offers customer and provider accounts only. An authorized database owner can promote a trusted, active account once. From `backend/`, replace the example email with the exact registered address.

```powershell
node promote-admin.js "owner@example.com"
```

Sign in again to open the admin dashboard. If an administrator already exists, manage roles from `/admin/users`.

## Verification

Run `npm run lint` and `npm run build` from `frontend/`. The production build is written to `frontend/dist/`.

For a walkthrough, use separate browser profiles for a customer and a provider so their session cookies stay independent. Create a request, submit an offer, compare and accept it, then check that the booking appears for both accounts. Use an isolated database for test transactions.

## Architecture

- **Frontend** — React 19, React Router 7, Vite 8, Tailwind CSS 4 and React Icons. Routes and session restoration live in `frontend/src/App.jsx`.
- **Backend** — Express 5 in `backend/server.js` handles authentication, role and ownership checks, business operations and uploads.
- **Sessions** — bcryptjs hashes passwords. Login sets a one-day JWT in the HttpOnly `token` cookie. Browser requests include credentials. `GET /api/me` restores the session and `GET /api/user/logout` clears it.
- **Storage** — Mongoose 9 models in `backend/db/db.js` cover users, service requests, offers, bookings, fixed services, portfolio items, reviews, messages and disputes.
- **Images** — Multer stores JPEG, PNG and WebP files in `backend/uploads/`. The limit is 5 MiB per image, with one optional request photo and up to eight images per offer or portfolio project. Files under `/uploads` are accessible to anyone with the URL.

### Routes and permissions

The [Arabic route guide](ROUTES.md) lists 23 React routes and 46 server routes, including the upload path. It documents each HTTP method, URL, purpose and access rule.

## Design references

The [Maharty Figma file](https://www.figma.com/design/2qcGR9TnlpOdd7XkpPZuRE/Maharty) and [Stitch project](https://stitch.google.com/projects/11104094969662591035) organize the design into 20 screens across five work areas. These images are design references. The running interface and route names may differ.

### Home — hero, service search & categories

![Home](images/home.png)

### Sign in & create account

![Login](images/login.png)

### Explore services — filters & provider cards

![Services](images/services.png)

### Create a service request — 3-step form with live summary

![Request a service](images/request-service.png)

## Team

| Team member | DEPI work area |
| --- | --- |
| Mohamed Khamis | Discovery, professional profiles and reviews |
| Mohamed Elemary | Accounts, onboarding and backend development |
| Hassan Tofaha | Customer requests and bookings |
| Mostafa Ramy | Professional workspace |
| Ahmed Shetaya | Administration and moderation |

## Current scope

Payments are recorded as cash transactions. Administrators review provider profiles manually. Online payment processing, external identity checks and push notifications remain future work.

## License

This project was developed as a **DEPI graduation project** for educational purposes. All rights reserved by the project team.
