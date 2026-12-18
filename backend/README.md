# Local Services Platform — Backend API Documentation

> **Base URL:** `http://localhost:3000`
> **Stack:** Node.js + Express 5 + MongoDB (Mongoose) + JWT (HttpOnly cookie) + Multer
> **Repo:** https://github.com/MohamedKhamis5/Local-Services-Platform

---

## 1. Run the backend

```bash
cd backend
npm install
npm start        # node server.js — listens on port 3000
```

Requirements: Node.js 20.19+ and a reachable MongoDB. Copy `.env.example` to `.env` and fill in the values first.
CORS allows the local development origins, `https://maharty-self.vercel.app`,
matching Maharty Vercel Preview origins, and any comma-separated origins in
`CLIENT_URL`. Credentials are enabled only for an explicitly allowed origin.
`GET /api/health` returns `{ "ok": true }` for hosting health checks.

### Deploying the API on Railway (with a Vercel frontend)

The frontend is a static Vite app for Vercel. Keep this Express API on Railway:
uploads and private provider-verification documents are written to disk, while
Vercel serverless filesystems are not persistent.

1. Create a Railway service from this repository and set its **Root Directory**
   to `backend`.
2. Use build command `npm ci` and start command `npm start`.
3. Add a Railway Volume mounted at `/data`, then set `STORAGE_DIR=/data`.
   This preserves both public uploads and private documents across deploys.
4. Configure these service variables (never commit their values):

   | Variable | Value |
   | --- | --- |
   | `MONGO_URI` | MongoDB Atlas connection string; the database must support transactions |
   | `JWT_SECRET` | A new, long random secret |
   | `NODE_ENV` | `production` |
   | `CLIENT_URL` | Public frontend origin; comma-separate any additional allowed origins |
   | `STORAGE_DIR` | `/data` |

   Railway supplies `PORT`; do not set it manually. Ensure the database accepts
   connections from the deployed API.
5. After deploy, confirm `https://<api-domain>/api/health` returns
   `{"ok":true}`. Copy the API's HTTPS origin (without `/api`) into the Vercel
   project's `VITE_API_URL` variable for Production, Preview, and Development,
   then redeploy the frontend.

Vercel and Railway default domains are cross-site. Production cookies use
`SameSite=None; Secure; HttpOnly` so the frontend can send them to the API.
Some browsers block third-party cookies, which can prevent sign-in from
persisting. For more reliable authentication, use custom domains under the
same site, e.g. `app.example.com` and `api.example.com`, and set `CLIENT_URL`
to the frontend origin.

Maharty Vercel Preview origins matching
`https://maharty-<preview>-hasantuffaha0s-projects.vercel.app` are allowed
automatically. Add any other Preview origin explicitly to `CLIENT_URL`.

## 2. How authentication works

1. `POST /api/user/login` with email + password.
2. The server creates a JWT (expires in **1 day**) and stores it in an **HttpOnly cookie** named `token`. The frontend never reads the token directly.
3. Every protected request must send the cookie. With `fetch`, always add:
   ```js
   credentials: 'include'
   ```
   With Axios: `axios.create({ baseURL: 'http://localhost:3000', withCredentials: true })`.
4. `GET /api/user/logout` clears the cookie.
5. `GET /api/me` returns the currently logged-in user (used on app load to restore the session).

> There is no `Authorization: Bearer` header in this API — auth is **cookie-only**.
> If a protected route returns `401 { "message": "No Token You Are Not Authenticated" }`, the user is not logged in (or the cookie wasn't sent — check `credentials: 'include'` and that the backend is on `localhost:3000`).

---

## 3. Endpoints overview

| # | Method | Endpoint | Auth | Description |
|---|--------|----------|------|-------------|
| 1 | POST | `/api/user/register` | No | Create a new user |
| 2 | POST | `/api/user/login` | No | Login, sets `token` cookie |
| 3 | GET | `/api/me` | Yes (cookie) | Get the logged-in user |
| 4 | GET | `/api/getusers` | Admin | List users for administration |
| 5 | GET | `/api/user/logout` | No | Logout, clears the cookie |
| 6 | POST | `/api/services/post` | Customer/admin | Create a service request (with media upload) |
| 7 | GET | `/api/services/get` | No | List all services |
| 8 | GET | `/api/services/getbyuser/:id` | Owner/admin | List services of one user |
| 9 | DELETE | `/api/admin/users/:id` | Admin | Permanently delete a user and dependent records |
| 10 | POST | `/api/disputes` | Customer/admin | Submit a dispute for an owned order |
| 11 | GET/PATCH | `/api/admin/disputes...` | Admin | Review, update, and resolve disputes |

---

## 4. Users & Auth

### 4.1 Register — `POST /api/user/register`

**Body (JSON):**

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `fname` | String | Yes | First name |
| `lname` | String | Yes | Last name |
| `phone` | String | Yes | |
| `city` | String | Yes | |
| `email` | String | Yes | Unique — duplicate returns 401 |
| `bdate` | Date | No | e.g. `"2005-03-14"` |
| `password` | String | Yes | Stored as bcrypt hash |
| `role` | String | No | Defaults to `customer`; registration accepts `customer` or `worker` |

**Example:**

```bash
curl -X POST http://localhost:3000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{"fname":"Ahmed","lname":"Ali","phone":"01000000000","city":"Cairo","email":"ahmed@test.com","bdate":"2005-01-01","password":"123456","role":"customer"}'
```

**Success — `201`:**
```json
{ "message": "User Created !", "user": { "_id": "...", "fname": "Ahmed", "...": "..." } }
```

**Errors:**
- `400` — invalid email, password, or phone
- `409` — email or phone already registered

### 4.2 Login — `POST /api/user/login`

**Body (JSON):** `{ "email", "password" }`

```bash
curl -X POST http://localhost:3000/api/user/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"email":"ahmed@test.com","password":"123456"}'
```

**Success — `200`:** sets the HttpOnly cookie `token` (valid 1 day) and returns:
```json
{ "message": "Signed In Succefully cookie created", "role": "customer", "status": "active", "onboardingStatus": "" }
```

**Errors:**
- `400` — missing identifier or password
- `401` — invalid credentials
- `403` — account suspended

### 4.3 Current user — `GET /api/me` 🔒

Requires the `token` cookie.

```bash
curl http://localhost:3000/api/me -b cookies.txt
```

**Success — `200`:**
```json
{ "user": { "_id": "...", "fname": "Ahmed", "email": "ahmed@test.com", "role": "customer" }, "message": "User is authenticated", "isAuth": true }
```

**Errors:** `401` no token · `404` user not found · `500` server error

### 4.4 List all users — `GET /api/getusers` 🔒

Requires the `token` cookie. Returns every user in the database.

**Success — `200`:**
```json
{ "users": [ { "_id": "...", "fname": "...", "...": "..." } ] }
```

The endpoint is restricted to administrators. It returns an empty `users` array
when there are no accounts.

### 4.5 Logout — `GET /api/user/logout`

Clears the `token` cookie.

**Success — `200`:**
```json
{ "message": "Logged out successfully" }
```

---

## 5. Services

### 5.1 Create a service — `POST /api/services/post`

Requires an authenticated customer or admin. Send
**`multipart/form-data`**; the requester is taken from the authenticated session,
not from a client-supplied user ID.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `images` | File | No | Up to 5 files total with the optional video, max **15 MB** each |
| `video` | File | No | Optional MP4, max **15 MB**; counts toward the 5-file total |
| `title` | String | Yes | |
| `category` | String | Yes | One of the configured service categories |
| `description` | String | Yes | |
| `budget` | String | Yes | |
| `date` | Date | No | e.g. `"2026-12-20"` |
| `time` | String | No | e.g. `"10:00"` |
| `location` | String | Yes | |
| `addressId` | String | No | Select one of the user's saved addresses |
| `isPublished` | Boolean | No | |

**Example (curl):**
```bash
curl -X POST http://localhost:3000/api/services/post \
  -b cookies.txt \
  -F "images=@/path/to/photo.jpg" \
  -F "title=Fix kitchen sink" \
  -F "category=plumbing" \
  -F "description=Leaking pipe under the sink" \
  -F "budget=500" \
  -F "date=2026-12-20" \
  -F "time=10:00" \
  -F "location=Cairo" \
  -F "isPublished=true"
```

**Example (fetch from React):**
```js
const formData = new FormData();
formData.append('image', fileInput.files[0]);
formData.append('requesterId', user._id);
formData.append('title', 'Fix kitchen sink');
formData.append('category', 'plumbing');
// ... the rest of the fields
await fetch('http://localhost:3000/api/services/post', {
  method: 'POST',
  body: formData,           // do NOT set Content-Type manually — the browser sets the boundary
});
```

**Success — `201`:**
```json
{ "message": "Service Created Succefully", "service": { "_id": "...", "title": "Fix kitchen sink", "...": "..." } }
```

**Errors:** `400` invalid input · `401` unauthenticated · `403` wrong role

### 5.2 List all services — `GET /api/services/get`

```bash
curl http://localhost:3000/api/services/get
```

**Success — `200`:**
```json
{ "services": [ { "_id": "...", "title": "...", "category": "plumbing", "...": "..." } ] }
```
Only published open requests are returned.

**Errors:** `500` — `{ "message": "error<...>" }`

### 5.3 List one user's services — `GET /api/services/getbyuser/:id`

`:id` = the user's `_id`. The caller must be that user or an administrator.

```bash
curl http://localhost:3000/api/services/getbyuser/693a1b2c3d4e5f6a7b8c9d0e -b cookies.txt
```

**Success — `200` (an empty list is valid):**
```json
{ "message": "Success", "services": [ ... ] }
```
Invalid IDs return `400`; another user's data is restricted to administrators.

---

## 6. Data models

### User (`mahartyuser` collection)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `fname`, `lname` | String | Yes | |
| `phone` | String | Yes | |
| `city` | String | Yes | |
| `email` | String | Yes, unique | |
| `bdate` | Date | No | |
| `password` | String | Yes | bcrypt hash |
| `role` | String | Yes, default `'customer'` | |

### Service (`Mahartyservices` collection)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `requesterId` | String | Yes | User `_id` |
| `title` | String | Yes | |
| `category` | String | Yes | One of the configured service category keys |
| `description` | String | Yes | |
| `image` | String | No | First uploaded image path, when present |
| `budget` | String | Yes | |
| `date` | Date | Yes | |
| `time` | String | Yes | |
| `location` | String | Yes | |
| `isPublished` | Boolean | No | |

---

## 7. Notes for the frontend team

- Set `VITE_API_URL` to the backend origin in deployed builds. Local development
  defaults to `http://localhost:3000`.
- Send `credentials: "include"` for cookie-authenticated requests. The shared
  frontend API helper already does this.
- Service images and videos are served from `/uploads`; private verification
  documents are served only through authenticated document endpoints.
- The admin user and dispute routes listed above are implemented and
  administrator-protected.

## 8. Operational constraints

- Account deletion is a hard delete performed in a MongoDB transaction. It
  removes related orders, offers, disputes, reviews, provider listings, user
  references in review reactions/reports, and associated stored files where
  cleanup is safe. It rejects self-deletion and deletion of another admin.
- There is no separate balance or session collection: earnings are derived
  from service records, and JWTs become invalid after the user record is
  deleted. Deleting a user also deletes service records involving that user,
  so their computed balances and order history are removed.
- MongoDB must support transactions for account deletion and dispute
  resolution. If transactions are unavailable, those operations fail without
  performing partial writes.

---

*Keep this API reference aligned with the route implementations in `routes/`.*
