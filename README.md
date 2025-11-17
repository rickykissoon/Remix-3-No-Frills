# Remix 3 No Frills Demo

This repo is a minimal example of using **Remix 3’s server primitives** (fetch-router + node-fetch-server) as a small HTTP framework:

- No bundler
- Server-rendered HTML pages
- Classic forms (GET + POST)
- JSON API endpoint
- Client-side interactivity using plain JavaScript files

Showcase's Remix 3 as a **server framework** first, with progressive enhancement on top.

---

## Tech Stack

- **Node.js** `http` server
- **@remix-run/node-fetch-server** – adapts Node’s HTTP server to the Fetch API
- **@remix-run/fetch-router** – HTTP router built on `Request`/`Response`
  - `route`, `formAction` – route definition helpers
  - `createRouter` – router instance
  - `formData` middleware – parses HTML form bodies
  - `response-helpers` – helpers for HTML/JSON responses
- **node:fs** – serves a plain JS file from disk (`public/clicker.js`)

---

## Project Layout

Key files:

- `server.js` – Node HTTP entrypoint
- `routes.js` – centralized route definitions
- `app/router.js` – all handlers wired to routes
- `public/clicker.js` – plain browser JavaScript for one interactive page

---

## Server Entry: `server.js`

```js
import { createServer } from "node:http";
import { createRequestListener } from '@remix-run/node-fetch-server';
import { router } from './app/router.js';

const server = createServer(
  createRequestListener((request) => router.fetch(request))
);

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

server.listen(port, () => {
  console.log(`Remix 3 demo running at http://localhost:${port}`);
});