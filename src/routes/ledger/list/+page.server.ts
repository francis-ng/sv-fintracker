import { listLedgers } from '#lib/server/ledger.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
  return {
    ledgers: listLedgers()
  }
}