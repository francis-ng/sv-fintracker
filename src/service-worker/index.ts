import { self } from '$app/service-worker';
import { dev, version } from '$app/env';
import { assets, immutable } from '$app/manifest';

const CACHE = `svfintracker-${version}`;

// Cache entries are matched by URL only: hosts may add `Vary` headers that a URL lookup can't satisfy.
const MATCH = { ignoreVary: true };

// `$app/manifest` paths are relative to the base path, i.e. to this service worker's own URL.
const to_url = (path: string) => new URL(path, self.location.href);

const OFFLINE_PAGE = to_url('offline.html').href;
const IMMUTABLE = new Set(immutable.map((file) => to_url(file.path).pathname));
const STATIC = new Set(assets.map((file) => to_url(file.path).pathname));

self.addEventListener('install', (event) => {
	// The offline page has to be cached before it is needed.
	event.waitUntil(caches.open(CACHE).then((cache) => cache.add(OFFLINE_PAGE)));
});

self.addEventListener('activate', (event) => {
	event.waitUntil(
		(async () => {
			for (const key of await caches.keys()) {
				if (key !== CACHE) await caches.delete(key);
			}

			await self.clients.claim();
		})()
	);
});

self.addEventListener('fetch', (event) => {
	const { request } = event;

	// Don't cache in development, and leave everything but GET to the browser.
	if (dev || request.method !== 'GET') return;

	const url = new URL(request.url);
	if (url.origin !== self.location.origin) return;

	// Everything rendered by the server (pages, `/api/*`, auth) depends on the
	// session cookie and is never cached; offline pages get the fallback instead.
	if (request.mode === 'navigate') {
		event.respondWith(networkOrOffline(request));
	} else if (IMMUTABLE.has(url.pathname)) {
		// Hashed file names: the content behind a path never changes.
		event.respondWith(cacheFirst(url.pathname, request));
	} else if (STATIC.has(url.pathname)) {
		// Unhashed files (icons, manifest): serve what we have, refresh for next time.
		event.respondWith(staleWhileRevalidate(url.pathname, request));
	}
});

async function networkOrOffline(request: Request): Promise<Response> {
	try {
		return await fetch(request);
	} catch (error) {
		const cached = await (await caches.open(CACHE)).match(OFFLINE_PAGE, MATCH);
		if (cached) return cached;
		throw error;
	}
}

async function cacheFirst(path: string, request: Request): Promise<Response> {
	const cache = await caches.open(CACHE);
	const cached = await cache.match(path, MATCH);
	if (cached) return cached;

	const response = await fetch(request);
	// A failed write must not fail a response we already have.
	if (response.ok) await cache.put(path, response.clone()).catch(() => {});
	return response;
}

async function staleWhileRevalidate(path: string, request: Request): Promise<Response> {
	const cache = await caches.open(CACHE);
	const cached = await cache.match(path, MATCH);
	if (!cached) return fetch(request);

	void fetch(request)
		.then((response) => (response.ok ? cache.put(path, response.clone()) : undefined))
		.catch(() => {});
	return cached;
}
