import { defineConfig } from "astro/config"
import lilium from "@liliumapps/web"
import site from "./site.config"

// The shared Lilium theme draws everything; this site gives it site.config.ts
// and its content (src/content, src/data, public/).
export default defineConfig({
  integrations: [lilium(site)],
})
