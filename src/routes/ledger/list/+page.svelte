<script lang="ts">
import { resolve } from '$app/paths';
import type { PageProps } from './$types';
import Plus from '@iconify-svelte/lucide/plus';
import { monthName } from '#lib/dates.ts';

const { data }: PageProps = $props();

function nextLedgerLink() {
  const nextMonth = data.ledgers.length === 0 ?
                    (new Date()).getMonth() + 1 :
                    data.ledgers[0].Month === 12 ?
                    1 :
                    data.ledgers[0].Month + 1;
  const nextYear = data.ledgers.length === 0 ?
                    (new Date()).getFullYear() :
                    data.ledgers[0].Month === 12 ?
                    data.ledgers[0].Year + 1 :
                    data.ledgers[0].Year;
  return resolve('/ledger/[year]/[month]', { year: nextYear.toString(), month: nextMonth.toString()});
}

const years = $derived(Array.from(new Set(data.ledgers.map(item => item.Year))))
const filteredLedgers = $derived(data.ledgers.filter(item => item.Year === selectedYear));
let selectedYear = $state(years[0]);
</script>

<main class="p-4 flex flex-col gap-2 max-w-7xl mx-auto">
  <h1 class="text-center text-3xl">Ledgers</h1>
  <fieldset class="fieldset">
    <legend class="fieldset-legend">Filter year</legend>
    <select class="select w-full" bind:value={selectedYear}>
      {#each years as year (year)}
        <option>{year}</option>
      {/each}
    </select>
  </fieldset>
  <div class="flex gap-2 mb-4">
    <a class="btn preset-tonal-primary flex-1 h-10" aria-label="Month" href={nextLedgerLink()}>
      <Plus width="18" height="18" />
      New
    </a>
    <a class="btn preset-tonal flex-1 h-10" aria-label="Month" href={resolve('/ledger/[year]/[month]', {year: '0', month: '0'})}>
      Fixed Items
    </a>
  </div>

  {#each filteredLedgers as ledger (ledger._id)}
    <a class="btn preset-tonal-surface h-12" aria-label="Month" href={resolve('/ledger/[year]/[month]', {year: ledger.Year.toString(), month: ledger.Month.toString()})}>
      {ledger.Year} {monthName(ledger.Month)}
    </a>
  {/each}
  </main>
