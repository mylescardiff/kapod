# KaPod! — kapod.show

One-page static site for the KaPod! podcast. React + Vite, no backend, hosted on Azure Static Web Apps.

## Run it locally

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
```

## How episodes update

`scripts/fetch-episodes.mjs` reads the channel's public YouTube feed and writes `src/data/episodes.json`.
It runs before every build, and the GitHub Action rebuilds the site **daily at 12:00 UTC**, so new
uploads appear on their own. To update right away: GitHub → Actions → "Build & deploy" → **Run workflow**.

Episodes are tagged with a segment when their title mentions it ("Force, Fantastic, or Fear" or
"Predalienator"). The feed holds YouTube's 15 most recent uploads.

## Editing content

- Hosts, segments, social links: `src/config.js`
- About text and page layout: `src/App.jsx`
- Styles: `src/styles.css`
- Images: `public/img/`

## Deploying (Azure Static Web Apps)

The Static Web App (`nice-ground-064a37e10`) is linked to this repo. Its deploy token is the repo secret
`AZURE_STATIC_WEB_APPS_API_TOKEN_NICE_GROUND_064A37E10`, used by
`.github/workflows/azure-static-web-apps-nice-ground-064a37e10.yml`.

- Every push to `main` builds and deploys; pull requests get a preview URL.
- A daily run at 12:00 UTC picks up new YouTube episodes.
- Custom domain `kapod.show` is set under the Static Web App → **Custom domains**.
