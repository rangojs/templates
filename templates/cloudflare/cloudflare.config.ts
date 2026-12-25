import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "rango-app",
    entrypoint: "./src/worker.rsc.tsx",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat", "nodejs_als"],
    // Bind resources here (add `bindings` to the import), for example:
    // env: { KV: bindings.kv({ id: "<namespace id>" }) },
  },
});
