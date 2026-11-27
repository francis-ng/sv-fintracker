import { listLedgers } from '#lib/server/ledger.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  return {
    ledgers: await listLedgers()
  }
}