// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// ── Deployment ────────────────────────────────────────────────────────────────
// Built by the Cloudflare Worker named `portfolio` from the GitHub repo
// (branch: main) and served at https://libo.dev. Build command
// `npm run build`, static assets in `dist`, Node version pinned by .nvmrc.
export default defineConfig({
  site: "https://libo.dev",
  base: "/",
  trailingSlash: "never",
  // Off on purpose: Layout.astro keeps prefetched pages in memory instead.
  // The browser's prefetch cache still revalidates over the network on click.
  prefetch: false,
  integrations: [icon()],
});
