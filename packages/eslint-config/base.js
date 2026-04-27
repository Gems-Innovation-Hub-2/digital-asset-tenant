import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";
import turboPlugin from "eslint-plugin-turbo";
import importPlugin from "eslint-plugin-import";
import { defineConfig } from "eslint/config";

export default defineConfig(
  {
    name: "@digital-asset/base/ignores",
    ignores: ["**/dist/**", "**/build/**"],
  },
  js.configs.recommended,
  {
    name: "@digital-asset/base/typescript",
    files: ["**/*.ts", "**/*.tsx"],
    extends: [tseslint.configs.strictTypeChecked, prettierConfig],
    plugins: {
      turbo: turboPlugin,
      import: importPlugin,
      prettier: prettierPlugin,
    },
    rules: {
      "no-duplicate-imports": "error",
      "@typescript-eslint/no-floating-promises": "off",
      "@typescript-eslint/no-misused-promises": "off",
      "prettier/prettier": "error",
      "turbo/no-undeclared-env-vars": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/only-throw-error": "off",
      "@typescript-eslint/no-unnecessary-type-parameters": "off",
      "import/no-extraneous-dependencies": [
        "error",
        {
          packageDir: ["."],
          devDependencies: [
            "**/test/**",
            "**/*.test.*",
            "**/*.spec.*",
            "**/vite.config.*",
            "**/eslint.config.*",
            "**/jest.config.*",
          ],
        },
      ],
    },
  },
);
