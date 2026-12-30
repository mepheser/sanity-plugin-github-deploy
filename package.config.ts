import { defineConfig } from "@sanity/pkg-utils";

export default defineConfig({
  tsconfig: "tsconfig.json",
  tsdoc: {
    rules: {
      "ae-missing-release-tag": "warn",
    },
  },
});
