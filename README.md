# SV Fintracker

My Fintracker app rewritten in Svelte and SvelteKit to learn the framework

## Install as an app (PWA)

The app is installable as a PWA (`static/manifest.webmanifest`). Serve it over HTTPS, or `localhost`:

- **Chrome / Edge (desktop):** install icon in the address bar, or the menu's install entry.
- **Chrome (Android):** menu → *Install app* (or *Add to Home screen*).
- **Safari (iPhone / iPad):** *Share* → *Add to Home Screen*. The installed app keeps its own
  cookies and the GitHub sign-in cannot return into it, so **sign in in Safari first**: the session
  is copied when the app is added.

The service worker (`src/service-worker/index.ts`) caches hashed build files and the files in
`static/`, shows `static/offline.html` when a page can't be loaded, and never caches server
responses. It is only active in production builds (`pnpm build` && `pnpm preview`), not in `vite dev`.