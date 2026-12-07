# RAREVO Store (customer website)

Static site. No build step, nothing to install. It reads products and places orders through the backend API.

## Run locally
1. Start the backend (port 4000).
2. `npm run dev` then open http://localhost:3000

## Deploy on Render (Static Site)
1. Put this folder in a GitHub repo.
2. In `js/config.js` set `RV_API` to your backend URL and `RV_ADMIN_URL` to your admin URL.
3. Render → New → Static Site → pick the repo. Build command: empty. Publish directory: `.` (or leave empty).
4. In the **backend** environment set `CORS_ORIGINS` (store + admin URLs, comma separated, no trailing slash) and `PUBLIC_URL` (this store's URL, used in password-reset emails).
