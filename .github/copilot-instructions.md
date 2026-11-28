# Project Instructions

## Project structure

- Treat `client/` and `server/` as separate applications with separate dependencies and environment files; there is no root package manifest.
- Astro pages belong in `client/src/pages/`. Keep shared page structure in `layouts/`, UI in `components/`, and reusable client-side helpers in `src/lib/`.
- Express setup and API routes currently live in `server/index.js`; MongoDB connection lifecycle and access belong in `server/database.js`.

## Style and conventions

- Follow the style of the file being changed. The server and Svelte components use JavaScript ES modules, double-quoted strings, and semicolons; Astro configuration uses its existing formatting.
- Keep changes focused and use the existing Astro, Svelte, Express, and MongoDB patterns. Avoid adding dependencies or abstractions unless needed.
- Keep API paths under `/api`; update the frontend API calls and backend routes together when changing a contract.
- Keep secrets and server-only configuration out of the client bundle. Use `.env.sample` for documenting required variables, and never commit real credentials.
- Enforce authentication and authorization on the server. For user-owned data, derive identity from the verified session and scope database operations to that user; never trust a user ID supplied by the browser.
- Keep credentialed CORS origins aligned with the actual frontend URL. Check the client environment, server `CLIENT_URL`, and documented development URLs together when changing ports or auth flows.
- Preserve existing behavior outside the requested scope. Report any relevant validation that could not be run.

## Running and validating

Run each app in its own terminal from the repository root:

```sh
cd server
pnpm dev
```

```sh
cd client
pnpm dev
```

Create local `.env` files from each app's `.env.sample` before running the server or making backend requests; provide valid local values without committing them. The backend listens on port `3000` by default. Confirm the configured frontend origin before testing cross-origin requests.

For frontend validation, run `pnpm build` from `client/`. The package manifests currently define no test or lint scripts; do not assume there is a root-level test, lint, or build command.
