<script lang="ts">
  import { browser } from '$app/env';
  import Github from '@iconify-svelte/lucide/github';
  import { signIn } from '#lib/auth-client.ts';

  // iPhone/iPad Home Screen web apps have their own cookie jar, and the GitHub
  // sign-in redirect finishes in Safari, so the app itself stays signed out.
  // `navigator.standalone` is WebKit-only; `maxTouchPoints` rules out Mac Safari.
  const isIosWebApp = browser
    && (navigator as Navigator & { standalone?: boolean }).standalone === true
    && navigator.maxTouchPoints > 0;
</script>

<div class="p-4 flex flex-col gap-2">
  <h1 class="text-center text-3xl mb-6">SV FinTracker</h1>
  <button class="btn preset-filled-brand h-10" onclick={() => signIn.social({ provider: 'github' })}>
    <Github width="20" height="20" />
    Sign in with GitHub
  </button>
  {#if isIosWebApp}
    <p class="text-center text-sm opacity-80">
      iOS can't bring the GitHub sign-in back into this app. Sign in in Safari, then remove the
      app from the Home Screen and add it again.
    </p>
  {/if}
</div>
