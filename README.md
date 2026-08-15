# Line 3 ASP Public Reference

A public, read-only website for the 23 alternative service plans in
`OPE-IN-00598 Alternative Service Plan for 22 Stations Line 3`, Rev. A01.

The site has no login, account, database, analytics or personal-data collection.
It includes fast text search, service-type filters and all 23 source movement
diagrams.

## Upload this ZIP to GitHub

1. Extract the ZIP on your computer.
2. Create a new empty GitHub repository.
3. Upload **the contents of the extracted folder** to the repository root.
4. Commit the files to the `main` branch.

The repository root should contain `app/`, `public/`, `worker/`, `package.json`,
`pnpm-lock.yaml`, `vite.config.ts` and `wrangler.jsonc`.

## Connect GitHub to Cloudflare

Use **Cloudflare Workers Builds** (not a static Pages preset), because the site
uses Vinext with Cloudflare's Vite plugin and a Worker entry point.

1. In Cloudflare, open **Workers & Pages** and choose **Create application**.
2. Choose **Import a repository** and connect the GitHub repository.
3. Use these settings:

   - Worker name: `line-3-asp-public-reference`
   - Production branch: `main`
   - Root directory: `/`
   - Build command: `pnpm build`
   - Deploy command: `pnpm exec wrangler deploy`
   - Non-production deploy command: `pnpm exec wrangler versions upload`
   - Environment variables: none

4. Deploy the Worker. The default `workers.dev` address is public.
5. Do not add a Cloudflare Access policy if the site should remain open without
   login.

Every push to `main` will trigger a new production build and deployment.

## Local development

Requirements: Node.js 22.13 or newer and pnpm.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`.

For a production check:

```bash
pnpm build
```

## Operational-data treatment

The website uses the Traffic Controller note and mission assignment when they
conflict with, or complete, the surrounding service narrative. The affected
plans carry a visible `NOTE-ALIGNED` badge: 02, 05, 08, 09, 12 and 22.

Plan 23 is shown as full train-service suspension with nearest-platform
detraining and full bus replacement between 3A1 and 3K1 when automatic running
is not possible.

The website remains a quick reference. The latest controlled instruction and
OCC direction remain authoritative.

## Technology

- React 19
- Vinext 1
- Vite 8
- Cloudflare Workers and Wrangler

No secrets are required. Do not commit local `.env` files if you add any later.
