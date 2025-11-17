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