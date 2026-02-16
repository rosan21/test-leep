import tseslint from "@typescript-eslint/eslint-plugin";
import tsparser from "@typescript-eslint/parser";
import prettierConfig from "eslint-config-prettier";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tsparser,
      sourceType: "module",
    },
    plugins: {
      "@typescript-eslint": tseslint,
    },
    rules: {
      ...tseslint.configs.recommended.rules,
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "off",
      "no-console": "warn",
      // Note: No formatting rules here (they're handled by Prettier)
    },
    ignores: [
      "node_modules/",
      "dist/",
      "build/",
      "src/assets/**/*.png,jpg,jpeg,gif,svg,ttf,woff,woff2",
      "docs/",
      "**/*.md",
    ],
  },
  prettierConfig, // This must come last to disable conflicting rules
]);
