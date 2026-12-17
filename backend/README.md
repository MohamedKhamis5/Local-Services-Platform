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
CORS allows only the origins in `CLIENT_URL` (default `http://localhost:5173`) with credentials.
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
   | `CLIENT_URL` | Exact public frontend origin; comma-separate any additional allowed origins |
   | `CROSS_SITE_COOKIES` | `true` for default Vercel and Railway domains |
   | `STORAGE_DIR` | `/data` |

   Railway supplies `PORT`; do not set it manually. Ensure the database accepts
   connections from the deployed API.
5. After deploy, confirm `https://<api-domain>/api/health` returns
   `{"ok":true}`. Copy the API's HTTPS origin (without `/api`) into the Vercel
   project's `VITE_API_URL` variable for Production, Preview, and Development,
   then redeploy the frontend.

Vercel and Railway default domains are cross-site. Some browsers block
third-party cookies, which can prevent sign-in from persisting. For reliable
authentication, use custom domains under the same site, e.g. `app.example.com`
and `api.example.com`; set `CLIENT_URL` to the app origin and
`CROSS_SITE_COOKIES=false`. HTTPS remains required in production.

Vercel Preview deployments have distinct origins. Add only the exact preview
origin(s) that should be allowed to `CLIENT_URL`, or point Preview builds at a
separate staging API with its own allowlist.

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
| 4 | GET | `/api/getusers` | Yes (cookie) | List all users |
| 5 | GET | `/api/user/logout` | No | Logout, clears the cookie |
| 6 | POST | `/api/services/post` | No | Create a service request (with image upload) |
| 7 | GET | `/api/services/get` | No | List all services |
| 8 | GET | `/api/services/getbyuser/:id` | No | List services of one user |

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
| `bdate` | Date | Yes | e.g. `"2005-03-14"` |
| `password` | String | Yes | Stored as bcrypt hash |
| `role` | String | Yes | Default `'customer'` (e.g. `customer`, `provider`, `admin`) |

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
- `401` — `{ "message": "email used before" }` (email already registered)
- `500` — `{ "message": "<error>" }`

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
{ "message": "Signed In Succefully cookie created" }
```

**Errors:**
- `401` — `{ "message": "Password not match please enter right password" }`
- `404` — `{ "message": "email not found" }`
- `500` — `{ "message": "internal server error" }`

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

**Errors:** `404` no users · `500` `{ "message": "problem in getting users" }`

> ⚠️ Note: this route only checks that the caller is logged in — it does **not** check that the caller is an admin. See "Known issues" below.

### 4.5 Logout — `GET /api/user/logout`

Clears the `token` cookie.

**Success — `200`:**
```json
{ "message": "Logged out successfully" }
```

---

## 5. Services

### 5.1 Create a service — `POST /api/services/post`

**Content-Type: `multipart/form-data`** (because of the image upload). Do **not** send JSON.

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `image` | File | Yes | Max **5 MB**. Saved to `./uploads` on the server |
| `requesterId` | String | Yes | `_id` of the user who requests the service |
| `title` | String | Yes | |
| `category` | String | Yes | One of: `plumbing`, `electricity`, `cooling`, `carpentry`, `paint`, `devices` |
| `description` | String | Yes | |
| `budget` | String | Yes | |
| `date` | Date | Yes | e.g. `"2026-12-20"` |
| `time` | String | Yes | e.g. `"10:00"` |
| `location` | String | Yes | |
| `isPublished` | Boolean | No | |

**Example (curl):**
```bash
curl -X POST http://localhost:3000/api/services/post \
  -F "image=@/path/to/photo.jpg" \
  -F "requesterId=693a1b2c3d4e5f6a7b8c9d0e" \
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

**Success — `200`:**
```json
{ "message": "Service Created Succefully", "service": { "_id": "...", "title": "Fix kitchen sink", "image": "uploads/photo.jpg1734...", "...": "..." } }
```

**Errors:** `500` — `{ "message": "Error<...>" }`

### 5.2 List all services — `GET /api/services/get`

```bash
curl http://localhost:3000/api/services/get
```

**Success — `200`:**
```json
{ "services": [ { "_id": "...", "title": "...", "category": "plumbing", "...": "..." } ] }
```

**Errors:** `500` — `{ "message": "error<...>" }`

### 5.3 List one user's services — `GET /api/services/getbyuser/:id`

`:id` = the user's `_id` (the same value stored as `requesterId`).

```bash
curl http://localhost:3000/api/services/getbyuser/693a1b2c3d4e5f6a7b8c9d0e
```

**Expected success — `200`:**
```json
{ "message": "Success", "services": [ ... ] }
```

> ⚠️ **This endpoint is currently broken** — see "Known issues" #3. It never returns the 200 response even when data exists.

---

## 6. Data models

### User (`mahartyuser` collection)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `fname`, `lname` | String | Yes | |
| `phone` | String | Yes | |
| `city` | String | Yes | |
| `email` | String | Yes, unique | |
| `bdate` | Date | Yes | |
| `password` | String | Yes | bcrypt hash |
| `role` | String | Yes, default `'customer'` | |

### Service (`Mahartyservices` collection)

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `requesterId` | String | Yes | User `_id` |
| `title` | String | Yes | |
| `category` | String | Yes | Enum: `plumbing`, `electricity`, `cooling`, `carpentry`, `paint`, `devices` |
| `description` | String | Yes | ⚠️ see issue #2 below |
| `image` | String | Yes | File path on the server, e.g. `uploads/photo.jpg...` |
| `budget` | String | Yes | |
| `date` | Date | Yes | |
| `time` | String | Yes | |
| `location` | String | Yes | |
| `isPublished` | Boolean | No | |

---

## 7. Notes for the frontend team

- **Base URL is `http://localhost:3000`** — the frontend pages already call it directly with `fetch` (`login.jsx`, `signup.jsx`, `App.jsx`, `adminusers.jsx`).
- **`frontend/src/services/api.js` is NOT connected to this backend** — it points to `jsonplaceholder.typicode.com`. Don't use it for real data until someone rewires it to `http://localhost:3000` with `withCredentials: true`.
- **Always send `credentials: 'include'`** on login, `/api/me`, `/api/getusers` and logout — otherwise the cookie won't be sent and you'll get 401.
- **Service creation needs `FormData`**, not JSON (because of the image).
- **Uploaded images are saved to `backend/uploads/`** but the folder is not served as static files yet — the frontend can't display an image by URL until `app.use('/uploads', express.static('uploads'))` is added.
- **No endpoints exist yet for:** updating/deleting users or services, provider offers, bookings/orders, disputes, or admin actions. The admin dashboard pages currently use local/mock data.

---

## 8. Known issues to fix (ordered by severity)

1. 🔴 **MongoDB password is hardcoded in `backend/db/db.js` and the repo is public.** Anyone on GitHub can read it and access the database. **Fix now:** change the password in MongoDB Atlas, move the connection string to a `.env` file (`MONGODB_URI=...`), load it with `dotenv`, and add `.env` to `.gitignore`. Never commit secrets.
2. 🔴 **JWT secret is hardcoded as `'SECRET'` in `server.js`** (login + auth middleware). Move it to `.env` as well.
3. 🔴 **`/api/services/getbyuser/:id` never returns data.** The code checks `if (services.services)` but `services` is an array, so the condition is always false and the 200 response never runs. On error it only does `console.log(err)` and never responds, so the request hangs. Fix: check `services.length` and always send a response in `catch`.
4. 🟠 **Typo in the Service schema:** the field is spelled `desription` in `db.js`, but the route sends `description`. Mongoose (strict mode) silently drops the unknown field — so the description is **never saved**. Fix: rename the schema field to `description`.
5. 🟠 **`/api/services/post` crashes when no image is uploaded:** `req.file.path` throws if `req.file` is undefined. Guard it (`req.file?.path`) or return 400 when the image is missing.
6. 🟠 **Password hashes leak in responses.** Register, login's `/api/me` and `/api/getusers` return the full user document including the bcrypt hash. Strip it before sending (e.g. `.select('-password')` or `delete user.password`).
7. 🟠 **`/api/getusers` has no admin check.** Any logged-in user (even a customer) can list all users. Add a role check: `if (req.user.role !== 'admin') return res.status(403)...` — this needs the role inside the JWT payload first (currently the token only carries `{ id }`).
8. 🟡 **Register logs the plaintext password** (`console.log(fname, ..., password, role)`) — remove it.
9. 🟡 **Duplicate email returns `401`** — the conventional status is `409 Conflict`.
10. 🟡 **Service creation has no auth** — anyone can post a service without logging in. Add `authmiddleware` to the route if that's intended.
11. 🟡 **Upload filenames** are `originalname + Date.now()` with no extension handling and no file-type filter — a user could upload any file type.

---

*Generated from the code in `backend/server.js` and `backend/db/db.js` (commit on 11 Dec 2026). If an endpoint changes, update this file with it.*
