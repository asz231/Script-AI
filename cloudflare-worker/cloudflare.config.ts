import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "14b814a3381511edfc9fb5bf74caa4ab",
  worker: {
    name: "script-ai",
    entrypoint: "./worker.js",
    compatibilityDate: "2026-12-26",
    observability: {
      enabled: true,
      traces: {
        enabled: true
      }
    }
  }
});
