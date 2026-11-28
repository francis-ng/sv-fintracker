<script lang="ts">
import type { LedgerItem } from '#lib/types.d.ts';
import Trash from '@iconify-svelte/lucide/trash';
import Calculator from '@iconify-svelte/lucide/calculator';
import Coins from '@iconify-svelte/lucide/coins';
import EditPad from './EditPad.svelte';

let { items = $bindable() }: {items:LedgerItem[]} = $props();
let clicked = $state(0);
let padRef: HTMLDialogElement;

function showPad() {padRef?.showModal()};
function closePad() {padRef?.close()};
</script>

<section class="flex flex-col gap-2">
  {#each items as item, i (i)}
    <div class="grid grid-cols-[auto_2.5rem_2.5rem] md:flex gap-2">
      <input class="input order-1 md:flex-1" type="text" placeholder="Item" bind:value={item.Label} />
      <div class="order-4 md:order-2 md:max-w-42 field-group grid-cols-[auto_1fr]">
        <label class="label label-text preset-tonal-brand" for={`amount-${i}`}><Coins width="16" height="16" /></label>
        <input class="input" type="number" name={`amount-${i}`} id={`amount-${i}`} placeholder="Item" bind:value={item.Amount} />
      </div>
      <button type="button" class="btn preset-tonal order-2 row-span-2 md:order-3 md:w-auto" aria-label="Input"
        onclick={() => {clicked=i; showPad()}}
      >
        <Calculator width="16" height="16" />
      </button>
      <button type="button" class="btn preset-tonal-error order-3 row-span-2 md:order-4 md:w-auto" aria-label="Delete"
        onclick={() => {items.splice(i, 1)}}
      >
        <Trash width="16" height="16" />
      </button>
    </div>
  {/each}
  <EditPad bind:ref={padRef} value={items[clicked]} close={closePad} />
</section>
