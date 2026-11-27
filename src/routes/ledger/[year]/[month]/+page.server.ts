import { getLedger } from '#lib/server/ledger.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
  return {
    ledger: await getLedger(parseInt(params.year), parseInt(params.month))
  }
}