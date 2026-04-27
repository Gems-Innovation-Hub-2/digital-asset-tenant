import baseConfig from "@digital-asset/eslint-config/elysia";
import tseslint from "typescript-eslint";

export default tseslint.config(...baseConfig, {
  files: ["**/*.ts", "**/*.tsx"],
  languageOptions: {
    parserOptions: {
      project: "./tsconfig.json",
      tsconfigRootDir: import.meta.dirname,
    },
  },
  rules: {
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/await-thenable": "error",
  },
});
