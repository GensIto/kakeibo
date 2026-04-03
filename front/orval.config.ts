import { defineConfig } from "orval";

export default defineConfig({
  kakeibo: {
    input: {
      target: "http://localhost:8000/openapi.json",
    },
    output: {
      target: "./src/lib/api/endpoints.ts",
      schemas: "./src/lib/api/models",
      client: "fetch",
      baseUrl: "http://localhost:8000",
      override: {
        mutator: {
          path: "./src/lib/custom-fetch.ts",
          name: "customFetch",
        },
      },
    },
  },
});
