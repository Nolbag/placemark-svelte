# Placemark

Placemark is a full-stack SvelteKit application for discovering, managing, mapping, and visualising walking trails in Ireland.

The application uses SvelteKit server-side loads and actions, MongoDB Atlas through Mongoose, Cloudinary for trail images, Leaflet for maps, and ECharts for charts.

## Features

- User signup, login, logout, and GitHub OAuth login
- Create, view, update, and delete trails
- Upload and delete trail images using Cloudinary
- Display trails on an interactive Leaflet map
- Visualise trail categories and difficulty levels with ECharts
- Server-side rendering with SvelteKit
- Runtime environment configuration for local and Netlify deployments

## Technology stack

- SvelteKit and Svelte 5
- TypeScript
- Mongoose and MongoDB Atlas
- Cloudinary
- Leaflet
- ECharts
- Netlify Functions through `@sveltejs/adapter-netlify`

## Application structure

Server-side route loads and form actions handle authentication, trail operations, database access, and image uploads. Mongoose models and stores are located under `src/lib/models`. Client-side components are responsible for the interactive map, charts, and form presentation.

Leaflet and ECharts remain client-side. MongoDB and Cloudinary credentials are only accessed by server-side modules.

## Routes

| Route             | Purpose                                |
| ----------------- | -------------------------------------- |
| `/`               | Application landing page               |
| `/login`          | Local user login and GitHub login link |
| `/signup`         | Create a local user account            |
| `/logout`         | End the current session                |
| `/trails`         | View and add trails                    |
| `/trails/[id]`    | View and edit an individual trail      |
| `/maps`           | Display trails on a Leaflet map        |
| `/charts`         | Display trail statistics with ECharts  |
| `/oauth/github`   | Start the GitHub OAuth flow            |
| `/oauth/callback` | Complete the GitHub OAuth flow         |

## Requirements

- Node.js
- npm
- A MongoDB Atlas connection string
- A Cloudinary account for image uploads
- A GitHub OAuth application for GitHub login

## Environment variables

Create a local `.env` file in the project root. The file is ignored by Git and must not be committed.

```env
MONGO_URL=mongodb+srv://<username>:<password>@<cluster>/<database>

cloudinary_name=<cloudinary-cloud-name>
cloudinary_key=<cloudinary-api-key>
cloudinary_secret=<cloudinary-api-secret>

GITHUB_CLIENT_ID=<github-client-id>
GITHUB_CLIENT_SECRET=<github-client-secret>
GITHUB_REDIRECT_URI=http://localhost:5173/oauth/callback
```

For a deployed Netlify site, configure the same variables in the Netlify environment settings. Set `GITHUB_REDIRECT_URI` to the deployed callback URL, for example:

```text
https://<your-site>.netlify.app/oauth/callback
```

The GitHub OAuth application must use the same callback URL.

## Developing locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application is then available at `http://localhost:5173`.

## Validation and production build

Run the SvelteKit type and component checks:

```bash
npm run check
```

Run formatting and lint checks:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Netlify deployment

The project is configured to use the Netlify adapter. The deployment configuration is defined in `netlify.toml`:

- Build command: `npm run build`
- Publish directory: `build`

Before deploying, add all required environment variables to the Netlify production environment. Do not commit `.env` files or place secret values in source code.

## Project conventions

- Server-only work belongs in `+page.server.ts`, `+server.ts`, server hooks, or server-only model modules.
- Client-only map and chart behaviour belongs in Svelte components.
- Trail fields use Placemark’s existing domain names, including `latitude` and `longitude`.
- Keep environment variables private unless they are explicitly intended for client-side use.
