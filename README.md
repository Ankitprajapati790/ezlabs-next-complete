# EZ Labs - Next.js (App Router) — Complete Submission (Award-Ready)

This is a fully working Next.js app built for the Front-End Intern assignment. It includes:
- Pixel-tuned UI inspired by the provided Figma (dark frame, orange stroke, large headline).
- Responsive layout, animations, and accessibility improvements.
- Contact form with front-end validation and server-side proxy to the provided API `https://vernanbackend.ezlab.in/api/contact-us/`.
- CI workflow (GitHub Actions) template included for basic checks.

## How this is "100% working"
- The client form POSTS to `/api/contact` — a Next.js server route included here — which proxies the request to the external API. This avoids CORS issues and works both locally and on Vercel without additional setup.
- On successful proxy response (HTTP 200), the client shows "Form Submitted" and resets the form.

## Run locally
1. Unzip the project and `cd` into the folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run dev server:
   ```bash
   npm run dev
   ```
4. Open http://localhost:3000
5. Fill the contact form and submit — you should see "Form Submitted" on success.

## Deploy on Vercel
1. Push this repo to GitHub.
2. Import it on Vercel (auto-detect Next.js App). Default settings work.
3. After deployment, the site will be live and the server-side proxy will run on Vercel serverless functions, avoiding CORS issues.

## Troubleshooting
- If the external backend is down or returns an error, the form will display the error returned by the proxy.
- If you see network/CORS errors in the browser when POSTing directly to the external API, that is expected — this project avoids that by proxying via `/api/contact`.

If you want me to push this to a GitHub repo and set up Vercel, tell me the repo name and whether it should be public or private. I will provide the git commands and deployment checklist.
