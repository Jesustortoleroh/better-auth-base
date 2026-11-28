# Project Overview

This repository contains two separate applications: an Astro frontend in `client/` and an Express/Node backend in `server/`. They have separate package manifests and are started independently; there is no root-level application or shared package.

## Code organization

```text
client/
  public/                 Static files served as-is
  src/
    assets/               Images and other imported assets
    components/           Astro and Svelte UI components
    layouts/              Shared page shell
    lib/                  Currently empty; suitable for shared frontend helpers
    pages/                Astro file-based routes
  astro.config.mjs        Astro and Svelte integration
  package.json            Frontend scripts and dependencies

server/
  index.js                Express app, middleware, API endpoints, startup
  database.js             MongoDB client lifecycle and database access
  package.json            Backend scripts and dependencies
  .env.sample             Backend environment variable examples

README.md                 Workspace setup instructions
```

The client uses Astro for page routing and composition, with Svelte components hydrated in the browser where needed. The server is a standalone Express application. Each side has its own environment configuration; the client reads its public API URL from `PUBLIC_BACKEND_URL`.

## Main frontend logic

- `client/src/pages/index.astro` is the home page and renders `Welcome.astro`.
- `client/src/pages/notes.astro` renders the interactive Svelte notes component with `client:load`.
- `client/src/layouts/Layout.astro` provides the shared HTML shell and loads `Header.svelte`.
- `client/src/components/Notes.svelte` contains the notes UI and its browser-side requests to list and create notes.
- `client/src/components/Header.svelte` provides the Home and Notes navigation.
- `client/src/lib/` currently has no files.

Astro's routes are page routes, not API routes. The Notes page's data operations happen in the hydrated Svelte component.

## Main backend logic

- `server/index.js` creates the Express app, configures CORS and JSON parsing, defines `GET /health`, and defines `GET /api/notes` and `POST /api/notes`.
- `server/database.js` connects to MongoDB, selects the database from `DATABASE_NAME` (defaulting to `better-auth`), and exports database lifecycle/access helpers.
- The Notes endpoints read and write documents in the MongoDB `notes` collection. The server initializes the database before it starts listening.

The comment above the notes routes says they should be protected, but no authentication or authorization check is currently applied. As written, notes are not associated with individual users.

## How the applications currently connect

The frontend and backend communicate directly over HTTP; there is no shared runtime, server-side proxy, or Astro API endpoint in this project.

`client/.env.sample` sets `PUBLIC_BACKEND_URL` to `http://localhost:3000/api`. `Notes.svelte` appends `/notes`, so its requests target:

- `GET http://localhost:3000/api/notes`
- `POST http://localhost:3000/api/notes`

Those paths match the Express routes in `server/index.js`. The backend's CORS middleware allows the origin in `CLIENT_URL` and enables credentialed CORS, but the current notes fetch calls do not set `credentials: "include"`.

There is a development-port mismatch to resolve when configuring local auth: `client/.env.sample` uses `CLIENT_URL=http://localhost:4323`, the backend CORS fallback is `http://localhost:4321`, and the root README gives a client URL on port `4322`. The allowed origin must match the actual frontend origin, especially when using cookie-based sessions.

## Recommended place for Better Auth

Better Auth and its MongoDB adapter are already listed as backend dependencies in `server/package.json`, but the application does not currently initialize Better Auth or mount its routes. Keep auth configuration on the trusted server side:

1. Add a focused module such as `server/auth.js` to configure the Better Auth instance and its MongoDB adapter, using the existing MongoDB connection/database setup where supported by the adapter.
2. Mount Better Auth's Express-compatible handler from `server/index.js` under its auth API path (commonly `/api/auth/*`). Keep this route before any catch-all route if one is added later.
3. Add authentication checks to protected backend routes, starting with the notes endpoints. Resolve the authenticated user from the session on the server and scope note reads/writes to that user; do not rely on a user ID supplied by the browser.
4. Put the browser-side Better Auth client/helper in `client/src/lib/` and use it from the Svelte UI for sign-in, sign-out, and session state. Keep secrets and server auth configuration out of the public Astro client bundle.
5. Configure the exact frontend origin in `CLIENT_URL` and the auth base URL in the server environment. For cross-origin cookie sessions, configure the frontend auth/API requests to include credentials and verify the corresponding CORS and cookie settings for the deployment origin.

This keeps session validation and access control in Express, where the protected data is served, while the Astro/Svelte app handles the user-facing authentication flow.
