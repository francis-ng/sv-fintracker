import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	MONGODB_URI: { description: 'The database connection string.' },
	MONGO_DB: { description: 'MongoDB database' },
	LEDGER_COLLECTION: { description: 'Collection for ledgers' },
	BETTER_AUTH_URL: {
		description: 'The app origin (base URL), e.g. `http://localhost:5173`.'
	},
	BETTER_AUTH_SECRET: {
		description: 'Secret used to sign tokens. For production use 32 characters generated with high entropy. See [Better Auth installation](https://www.better-auth.com/docs/installation).'
	},
	GITHUB_ID: { description: 'Github App ID' },
	GITHUB_SECRET: { description: 'Github App secret' }
});
