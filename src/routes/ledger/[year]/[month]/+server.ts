import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { saveLedger } from '#lib/server/ledger.ts';
import type { SerializableLedger } from '#lib/types.js';

export const PUT: RequestHandler = async ({ request }) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const { ledger }: { ledger: SerializableLedger } = await request.json();
  const result = await saveLedger(JSON.stringify(ledger));
  if (result.acknowledged) {
    return Response.json({ message: 'Saved' });
  }
  else {
    return error(500)
  }
}