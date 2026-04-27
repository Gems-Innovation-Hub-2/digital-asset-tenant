import globals from "globals";
import security from "eslint-plugin-security";
import baseConfig from "./base.js";
import { defineConfig } from "eslint/config";

export default defineConfig(...baseConfig, {
  name: "@digital-asset/elysia/node-typescript",
  files: ["**/*.ts"],
  languageOptions: {
    globals: globals.node,
    ecmaVersion: "latest",
    sourceType: "module",
    parserOptions: {
      project: "./tsconfig.json",
      tsconfigRootDir: import.meta.dirname,
    },
  },
  rules: {
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/await-thenable": "error",
  },
  plugins: { security },
});
