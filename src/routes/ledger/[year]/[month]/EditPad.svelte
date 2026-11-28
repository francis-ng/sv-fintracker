<script lang="ts">
import { fade } from 'svelte/transition';
import Backspace from '@iconify-svelte/lucide/delete';
import Plus from '@iconify-svelte/lucide/plus';
import Minus from '@iconify-svelte/lucide/minus';
import type { LedgerItem } from '#lib/types.js';

const round2 = (n: number) => Math.round(n * 100) / 100;
type EditPadProps = {
  ref: HTMLDialogElement,
  value: LedgerItem,
  close: () => void
}

let { ref = $bindable(), value = $bindable(), close }: EditPadProps = $props();
let typed = $state('');
let parsedEntry = $derived(typed === '' || typed === '.' ? 0 : parseFloat(typed))
let canApply = $derived(parsedEntry !== 0);

function press(key: string) {
  if (key === 'backspace') typed = typed.slice(0, -1);
  else if (key === 'clear') typed = '';
  else if (key === '.') typed = typed === '' ? '0.' : typed.includes('.') ? typed : typed + '.';
  else typed += key;
}

function apply(sign: 1 | -1) {
  value.Amount = round2(parsedEntry * sign + value.Amount);
  typed = '';
  close();
}
</script>

<dialog bind:this={ref} closedby="any" class="dialog preset-filled-surface-100-900 animate-dialog w-full md:w-sm">
  <article>
    <aside class="flex flex-col gap-2">
      <div class="text-slate-300">{value.Label}</div>
      <div class="h-8">{typed}</div>
      <div class="grid grid-cols-3 gap-1.5">
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('clear')}>C</button>
        <button class="p-5 btn preset-filled-surface-500 col-span-2" onclick={() => press('backspace')}><Backspace width="16" height="16" /></button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('7')}>7</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('8')}>8</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('9')}>9</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('4')}>4</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('5')}>5</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('6')}>6</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('1')}>1</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('2')}>2</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('3')}>3</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('0')}>0</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('00')}>00</button>
        <button class="p-5 btn preset-filled-surface-500" onclick={() => press('.')}>.</button>
      </div>
    </aside>
  </article>
  <footer class="flex gap-2">
    <button class="btn flex-1 preset-filled-surface-500 h-12 place-items-center" aria-label="Deduct" onclick={() => apply(-1)}>
      <Minus width="16" height="16" />
      {#if canApply}
        <span transition:fade={{duration:200}} class="text-xs opacity-70">{round2(value.Amount - parsedEntry).toString()}</span>
      {/if}
    </button>
    <button class="btn flex-1 preset-filled-primary-400-600 h-12 place-items-center" aria-label="Add" onclick={() => apply(1)}>
      <Plus width="16" height="16" />
      {#if canApply}
        <span transition:fade={{duration:200}} class="text-xs opacity-70">{round2(value.Amount + parsedEntry).toString()}</span>
      {/if}
    </button>
  </footer>
</dialog>
