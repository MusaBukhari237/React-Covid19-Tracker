# React COVID-19 Tracker

Use Node.js 22.12 or newer on the 22 LTS line, or Node.js 24.

```sh
npm ci
npm start
npm run build
```

Vite writes the production site to `dist/`. To check the built app with Chromium, run `npx playwright install chromium` followed by `npm test`.

The tracker uses the original Mathdroid COVID-19 API. If the source is unavailable, the app displays a status message. Browser tests substitute fixture data for the upstream API.
