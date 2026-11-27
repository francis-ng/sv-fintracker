<script lang="ts">
import type { LedgerItem } from '#lib/types.d.ts';
import Trash from '@iconify-svelte/lucide/trash';
import Calculator from '@iconify-svelte/lucide/calculator';
import EditPad from './EditPad.svelte';

let { items = $bindable() }: {items:LedgerItem[]} = $props();
let clicked = $state(0);
let padRef: HTMLDialogElement;

function showPad() {padRef?.showModal()};
function closePad() {padRef?.close()};
</script>

<section class="flex flex-col gap-2">
  {#each items as item, i (i)}
    <div class="flex gap-2">
      <input class="input flex-1" type="text" placeholder="Item" bind:value={item.Label} />
      <input class="input max-w-32" type="number" placeholder="Item" bind:value={item.Amount} />
      <button type="button" class="btn preset-tonal" aria-label="Input"
        onclick={() => {clicked=i; showPad()}}
      >
        <Calculator width="16" height="16" />
      </button>
      <button type="button" class="btn preset-tonal-error" aria-label="Delete"
        onclick={() => {items.splice(i, 1)}}
      >
        <Trash width="16" height="16" />
      </button>
    </div>
  {/each}
  <EditPad bind:ref={padRef} value={items[clicked]} close={closePad} />
</section>