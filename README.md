# Élana Muslimah Website & Content Studio

A $0/month, fast static-first website built with **Astro + Tailwind CSS** (hosted on **Cloudflare Pages**), **Sanity CMS** (for non-technical staff logins to manage sliders, events, courses, and blog posts), and **Cloudflare D1** (+ optional Google Sheets sync) for event & course registrations.

## Project Folders
- `website/` — Astro + Tailwind frontend, `/api/register` & `/api/enquiry` endpoints, and WebP images (`public/images/`).
- `studio/` — Sanity Studio CMS dashboard where team members log in to edit sliders, events, courses, services, and posts.

## 1. Run Locally
```bash
cd website
npm run dev
```
The site runs immediately using bundled content from Élana Muslimah's courses, events, and blogs until you connect your live Sanity project ID.

## 2. Connect Free Sanity CMS (Team Login)
1. Create a free account at [sanity.io](https://www.sanity.io/) (no credit card required, up to 20 team logins).
2. In `studio/`, create or link your project:
   ```bash
   cd studio
   npx sanity login
   npx sanity projects create "Elana Muslimah"
   ```
3. Copy the Project ID into `studio/.env` (`SANITY_STUDIO_PROJECT_ID=...`) and `website/.env` (`PUBLIC_SANITY_PROJECT_ID=...`).
4. In Sanity Manage (`sanity.io/manage` -> API -> CORS Origins), add `https://www.elanamuslimah.org` and `http://localhost:4321`.
5. Deploy the admin portal for free:
   ```bash
   cd studio
   npx sanity deploy
   ```
   Your non-technical team can now log in at `https://elanamuslimah.sanity.studio` (or via `/admin` on the main site).

## 3. Host Free on Cloudflare Pages + D1 (Registrations)
1. Push this repo to a private GitHub repository.
2. In **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**:
   - Root directory: `website`
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Create a free D1 database:
   ```bash
   cd website
   npx wrangler d1 create elana-muslimah-db
   ```
   Put the returned `database_id` into `website/wrangler.jsonc`, then initialize the tables:
   ```bash
   npx wrangler d1 execute elana-muslimah-db --remote --file=./db/schema.sql
   ```
4. In Cloudflare Pages **Settings -> Environment Variables**, add:
   - `PUBLIC_SANITY_PROJECT_ID`
   - `PUBLIC_SANITY_DATASET` = `production`
   - `ADMIN_EXPORT_KEY` (a strong password for downloading CSVs on `/admin`)
   - *(Optional)* `GOOGLE_SHEETS_WEBHOOK_URL` (see `website/docs/GOOGLE_SHEETS_WEBHOOK.gs`)
   - *(Optional)* `RESEND_API_KEY`, `NOTIFICATION_FROM_EMAIL`, `NOTIFICATION_ADMIN_EMAIL`
5. **Auto-Publish from Sanity:** In Cloudflare Pages -> **Settings -> Builds & deployments -> Deploy hooks**, create a hook URL and paste it into Sanity -> **API -> Webhooks** so clicking **Publish** in Sanity automatically updates the live site.
6. Attach your custom domain under **Custom domains** in Cloudflare Pages.
