<script lang="ts">
import logo from '#lib/assets/favicon.svg';
import { useSession } from '#lib/auth-client.ts';

const session = useSession();
</script>

<div class="w-full flex p-4 justify-between place-items-center">
  <img src={logo} alt="Logo" width="48" height="48" />
  <div>{$session.data?.user.email}</div>
</div>