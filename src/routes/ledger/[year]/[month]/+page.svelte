<script lang="ts">
import type { PageProps } from './$types';
import Back from '@iconify-svelte/lucide/chevron-left';
import Plus from '@iconify-svelte/lucide/plus';
import Save from '@iconify-svelte/lucide/cloud-upload';
import { Progress, Tabs, Toast } from '@skeletonlabs/skeleton-svelte';
import { monthName } from '#lib/dates.ts';
import { toaster } from '#lib/utils.ts';
import type { SerializableLedger } from '#lib/types.d.ts';
import LedgerItems from './LedgerItems.svelte';

const { data, params }: PageProps = $props();
let saving = $state(false);
let ledgerState = $state<SerializableLedger>();
let failed = $state(false);

$effect(() => {
  void data.ledger.then(
    (ledger) => ledgerState = ledger,
    () => (failed = true)
  );
});

let totalIncome = $derived(ledgerState?.Credits.reduce((prev, cur) => prev + cur.Amount, 0) ?? 0);
let totalExpenses = $derived(ledgerState?.Debits.reduce((prev, cur) => prev + cur.Amount, 0) ?? 0);
let totalNet = $derived(totalIncome - totalExpenses);

async function save() {
  if (!ledgerState) return;
  saving = true;
  const response = await fetch(`/ledger/${params.year}/${params.month}`, {
    method: 'PUT',
    body: JSON.stringify({ ledger: ledgerState }),
    headers: {
      'content-type': 'application/json',
      'accept': 'application/json'
    }
  });

  if (response.ok) {
    toaster.success({
      title: 'Saved',
      description: 'Save complete'
    })
  }
  else {
    toaster.error({
      title: 'Failed',
      description: 'Save failed'
    })
  }
  saving = false;
}
</script>

<section class="p-4 flex flex-col gap-2 max-w-7xl mx-auto">
  <h1 class="text-center text-3xl">{monthName(Number(params.month))} {Number(params.year) === 0 ? '' : params.year}</h1>
  <section class="flex gap-2 justify-between">
    <button class="btn preset-filled-surface-500 h-10" aria-label="Back" onclick={() => navigation.back()}><Back width="28" height="28" /></button>
    <button class="btn preset-filled-primary-500 px-8 h-10 place-items-center" aria-label="Save" onclick={save} disabled={!ledgerState}>
      <Save width="28" height="28" />
      Save
      {#if saving}
        <Progress class="w-fit items-center" value={null}>
          <Progress.Circle class="[--size:--spacing(4)]">
            <Progress.CircleTrack class="stroke-brand-dark" />
            <Progress.CircleRange class="stroke-brand-contrast-dark" />
          </Progress.Circle>
        </Progress>
      {/if}
    </button>
  </section>
  {#if ledgerState}
    {@const ledger = ledgerState}
    <main>
      <Tabs defaultValue="debit">
        <Tabs.List>
          <Tabs.Trigger class="flex-1" value="debit">Expenses</Tabs.Trigger>
          <Tabs.Trigger class="flex-1" value="credit">Income</Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Content value="debit">
          <LedgerItems bind:items={ledger.Debits} />
          <button class="btn preset-filled-surface-100-900 h-10 w-full mt-2" aria-label="Add" onclick={() => ledger.Debits.push({ Label: '', Amount: 0 })}><Plus width="18" height="18" /></button>
        </Tabs.Content>
        <Tabs.Content value="credit">
          <LedgerItems bind:items={ledger.Credits} />
          <button class="btn preset-filled-surface-100-900 h-10 w-full mt-2" aria-label="Add" onclick={() => ledger.Credits.push({ Label: '', Amount: 0 })}><Plus width="18" height="18" /></button>
        </Tabs.Content>
      </Tabs>
    </main>
    <footer class="flex flex-col gap-2 place-items-end">
      <table class="table">
        <tbody class="[&>tr]:hover:preset-tonal-brand text-right">
          <tr>
            <td class="font-bold">Income</td>
            <td>{totalIncome}</td>
          </tr>
          <tr>
            <td class="font-bold">Expenses</td>
            <td>{totalExpenses}</td>
          </tr>
          <tr>
            <td class="font-bold">Net</td>
            <td>{totalNet}</td>
          </tr>
        </tbody>
      </table>
    </footer>
  {:else if failed}
    <p class="p-8 text-center">Failed to load ledger.</p>
  {:else}
    <Progress class="p-4 items-center" value={null}>
      <Progress.Circle class="[--size:--spacing(12)]">
        <Progress.CircleTrack />
        <Progress.CircleRange />
      </Progress.Circle>
    </Progress>
  {/if}
  <Toast.Group {toaster}>
    {#snippet children(toast)}
      <Toast toast={toast}>
        <Toast.Message>
        <Toast.Title>{toast.title}</Toast.Title>
        <Toast.Description>{toast.description}</Toast.Description>
        </Toast.Message>
        <Toast.CloseTrigger />
      </Toast>
    {/snippet}
</Toast.Group>
</section>
