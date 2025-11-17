import { route, formAction } from '@remix-run/fetch-router';

export const routes = route({
    home: "/",
    contact: formAction('contact'),
    api: {
        time: '/api/time',
    },
    counter: '/counter',
    clicker: '/clicker',
    counterScript: '/scripts/counter',
    clickerScript: '/scripts/clicker.js',
});