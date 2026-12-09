<script lang="ts">
import { resolve } from '$app/paths';
import type { PageProps } from './$types';
import { Progress } from '@skeletonlabs/skeleton-svelte';
import Plus from '@iconify-svelte/lucide/plus';
import { monthName } from '#lib/dates.ts';
import type { SerializableLedger } from '#lib/types.d.ts';

const { data }: PageProps = $props();

let ledgers = $state<SerializableLedger[]>([]);
let selectedYear = $state<number>();
let loading = $state(true);
let failed = $state(false);

const years = $derived(Array.from(new Set(ledgers.map(item => item.Year))))
const filteredLedgers = $derived(ledgers.filter(item => item.Year === selectedYear));

$effect(() => {
  void data.ledgers.then(
    (loaded) => {
      ledgers = loaded;
      selectedYear = loaded[0]?.Year;
      loading = false;
    },
    () => {
      loading = false;
      failed = true;
    }
  );
});

function nextLedgerLink() {
  const nextMonth = ledgers.length === 0 ?
                    (new Date()).getMonth() + 1 :
                    ledgers[0].Month === 12 ?
                    1 :
                    ledgers[0].Month + 1;
  const nextYear = ledgers.length === 0 ?
                    (new Date()).getFullYear() :
                    ledgers[0].Month === 12 ?
                    ledgers[0].Year + 1 :
                    ledgers[0].Year;
  return resolve('/ledger/[year]/[month]', { year: nextYear.toString(), month: nextMonth.toString()});
}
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

  {#if loading}
    <Progress class="p-4 items-center" value={null}>
      <Progress.Circle class="[--size:--spacing(12)]">
        <Progress.CircleTrack />
        <Progress.CircleRange />
      </Progress.Circle>
    </Progress>
  {:else if failed}
    <p class="p-4 text-center">Failed to load ledgers.</p>
  {:else}
    {#each filteredLedgers as ledger (ledger._id)}
      <a class="btn preset-tonal-surface h-12" aria-label="Month" href={resolve('/ledger/[year]/[month]', {year: ledger.Year.toString(), month: ledger.Month.toString()})}>
        {ledger.Year} {monthName(ledger.Month)}
      </a>
    {/each}
  {/if}
  </main>
