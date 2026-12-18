# Maharty frontend

## Deploy to Vercel

Create a Vercel project from this repository and set **Root Directory** to
`frontend`. Use the default Vite build settings:

| Setting | Value |
| --- | --- |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |

Add this environment variable for **Production** and **Preview**, using the
public HTTPS origin of the backend for that environment. Prefer a separate
staging API for Preview deployments:

| Variable | Example |
| --- | --- |
| `VITE_API_URL` | `https://your-api.up.railway.app` |

The value must be an HTTPS origin only (no `/api` suffix or other path). Vite
embeds it during the build, so redeploy after changing it. Production-mode
builds fail if it is missing or invalid rather than silently pointing at
localhost. For local `npm run dev`, use `frontend/.env.local` with
`VITE_API_URL=http://localhost:3000`.

The included [Vercel configuration](vercel.json) provides SPA route fallback
and security headers. Deploy the API first; backend hosting and environment
variables are documented in [backend README](../backend/README.md).

### Cookie note

Vercel and Railway default domains are different sites, so production uses
cross-site cookies. Some browsers may block third-party cookies on those
domains. For reliable sign-in, attach custom domains under the same site, for
example `app.example.com` on Vercel and `api.example.com` on Railway, and
configure the backend cookie setting as described in the backend deployment
instructions.
