<script lang="ts">
import Github from '@iconify-svelte/lucide/github';
import { signIn } from '#lib/auth-client.ts';
</script>

<div class="p-4 flex flex-col gap-2">
  <h1 class="text-center text-3xl">SV FinTracker</h1>
  <button class="btn btn-primary" onclick={() => signIn.social({ provider: 'github' })}>
    <Github width="20" height="20" />
    Sign in with GitHub
  </button>
</div>
