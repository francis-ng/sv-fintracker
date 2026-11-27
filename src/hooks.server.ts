import type { Handle } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { redirect } from '@sveltejs/kit';
import { auth } from '#lib/server/auth.ts';
import { svelteKitHandler } from 'better-auth/svelte-kit';

const APP_ROUTE = '/ledger';
const LANDING_ROUTE = '/';

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	// Page-level redirects; never applied to the Better Auth API endpoints.
	if (!building && !event.isSubRequest && !event.url.pathname.startsWith('/api/auth')) {
		if (event.route.id === LANDING_ROUTE && session) {
			redirect(302, `${APP_ROUTE}/list`);
		}

		if (event.route.id?.startsWith(APP_ROUTE) && !session) {
			redirect(302, LANDING_ROUTE);
		}
	}

	return svelteKitHandler({ event, resolve, auth, building });
};

export const handle: Handle = handleBetterAuth;
