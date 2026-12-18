# Maharty — Local Services Platform

DEPI graduation project. The frontend is deployed on Vercel; the Express API and
its persistent uploads are hosted separately on Railway.

## Deploy

Follow the deployment instructions in the [frontend README](frontend/README.md)
and [backend README](backend/README.md). Deploy the backend first, then set
`VITE_API_URL` in the Vercel project to the public HTTPS origin of the API.

The backend needs MongoDB and a Railway Volume mounted at `/data` for uploads
and private verification documents. Do not deploy the backend as a Vercel
function while it uses local disk storage.
