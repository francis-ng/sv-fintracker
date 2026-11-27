import { BETTER_AUTH_SECRET, GITHUB_ID, GITHUB_SECRET } from '$app/env/private';
import { betterAuth } from 'better-auth/minimal';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';

export const auth = betterAuth({
	secret: BETTER_AUTH_SECRET,
	session: {
    cookieCache: {
			version: "1",
      enabled: true,
      maxAge: 7 * 24 * 60 * 60, // 7 days
      strategy: 'jwe',
      refreshCache: true
    }
  },
  account: {
    storeStateStrategy: 'cookie',
    storeAccountCookie: true
  },
  socialProviders: {
    github: {
      clientId: GITHUB_ID,
      clientSecret: GITHUB_SECRET
    }
  },
  pages: {
    signIn: '/'
  },
	plugins: [
		sveltekitCookies(getRequestEvent) // make sure this is the last plugin in the array
	]
});
