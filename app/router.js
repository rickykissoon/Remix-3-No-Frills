import { createRouter } from "@remix-run/fetch-router";
import { formData } from '@remix-run/fetch-router/form-data-middleware';
import * as res from '@remix-run/fetch-router/response-helpers';
import { routes } from '../routes.js';
import fs from "node:fs";

export const router = createRouter({
    middleware: [
        formData(),
    ],
});

router.get(routes.home, () => {
    return res.html(`
        <!doctype html>
        <html>
            <body>
                <h1>Remix 3 Demo</h1>
                <ul>
                    <li><a href="${routes.contact.index.href()}">Contact form (GET + POST)</a></li>
                    <li><a href="${routes.counter.href()}">Counter page with JS</a></li>
                    <li><a href="${routes.api.time.href()}">Time JSON API</a></li>
                </ul>
            </body>
        </html>
    `);
});

router.map(routes.contact, {
    index() {
        return res.html(`
            <!doctype html>
            <html>
                <body>
                    <h1>Contact Us</h1>
                    <form method="POST" action="${routes.contact.action.href()}">
                        <label>
                            Message
                            <input type="text" name="message" />
                        </label>
                        <button type="submit">Send</button>
                    </form>
                    <p><a href="${routes.home.href()}">Back home</a></p>
                </body>
            </html>
        `);
    },
    action({ formData }) {
        const message = formData.get('message') ?? '';
        console.log('message', message);
        const safeMessage = String(message).slice(0, 200);

        return res.html(`
            <!doctype html>
            <html>
                <body>
                    <h1>Thanks!</h1>
                    <p>You said: ${safeMessage}</p>
                    <p><a href="${routes.contact.index.href()}">Send another</a></p>
                    <p><a href="${routes.home.href()}">Back home</a></p>
                </body>
            </html>
        `);
    },
});

router.get(routes.api.time, () => {
    const now = new Date();
    return res.json({ now: now.toISOString() });
});

router.get(routes.counter, () => {
    return res.html(`
        <!doctype html>
        <html>
            <body>
                <h1>Counter demo (plain JS module)</h1>
                <p>Current count: <span id="count">0</span></p>
                <button id="increment">Increment</button>

                <script type="module" src="${routes.counterScript.href()}"></script>
            </body>
        </html>
    `);
});

router.get(routes.clickerScript, async () => {
    const js = await fs.promises.readFile('public/clicker.js', 'utf-8');

    return new Response(js, {
        headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
    });
});

router.get(routes.clicker, () => {
    return res.html(`
        <!doctype html>
        <html>
            <body>
                <button id="clicker">Click me</button>
                <div id="output"></div>

                <script src="${routes.clickerScript.href()}"></script>
            </body>
        </html>
    `);
});

router.get(routes.counterScript, () => {
    const js = `
        document.addEventListener('DOMContentLoaded', () => {
            const button = document.getElementById('increment');
            const span = document.getElementById('count');
            if (!button || !span) return;
            
            let count = 0;

            button.addEventListener('click', async () => {
                count++;
                span.textContent = String(count);
                
                try {
                    const res = await fetch('${routes.api.time.href()}');
                    if (res.ok) {
                        const data = await res.json();
                        console.log('Server time:', data.now);
                    }
                } catch (err) {
                    console.error('Failed to fetch time', err);
                }
            })
        })
    `;

    return new Response(js, {
        headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
    });
});