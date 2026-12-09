import { getLedger } from '#lib/server/ledger.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  return {
    ledger: getLedger(parseInt(params.year), parseInt(params.month))
  }
}