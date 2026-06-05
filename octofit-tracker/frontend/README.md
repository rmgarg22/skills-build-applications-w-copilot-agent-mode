# Octofit Tracker Frontend

React 19 presentation tier for the Octofit Tracker multi-tier application.

## Environment

`VITE_CODESPACE_NAME` must be defined so the frontend can call the public backend port. Create `octofit-tracker/frontend/.env.local` with your Codespace name:

```text
VITE_CODESPACE_NAME=your-codespace-name
```

The app builds API endpoints with Vite environment variables through `import.meta.env`:

```text
https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/[component]/
```

If `VITE_CODESPACE_NAME` is unset, the app shows a configuration warning instead of attempting `https://undefined-8000.app.github.dev` requests.

## Scripts

```bash
npm install --prefix octofit-tracker/frontend
npm run dev --prefix octofit-tracker/frontend
npm run build --prefix octofit-tracker/frontend
```
