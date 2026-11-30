# donation-svelte

Donation front end - client state held in Svelte runes, visualised with Frappe charts and Leaflet maps.

Configured for deployment to Netlify: adapter-netlify, netlify.toml, and the Leaflet assets served from `static`.
Set `baseUrl` in `src/lib/services/donation-service.ts` to the url of your deployed Hapi API.

## Developing

```bash
npm install
npm run dev
```

## Building

```bash
npm run build
```

You can preview the production build with `npm run preview`.
