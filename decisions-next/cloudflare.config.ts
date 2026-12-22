import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "1e1d23d623382146c4ca714472fe4e7e",
  worker: {
    name: "decisions",
    compatibilityDate: "2026-12-22",
    domains: ["decisions.calebguy.com"],
    observability: {
      enabled: true,
      traces: { enabled: true, headSamplingRate: 0.05 },
    },
  },
});
