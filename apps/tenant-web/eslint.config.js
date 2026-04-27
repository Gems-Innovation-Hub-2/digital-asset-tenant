import config from "@digital-asset/eslint-config/vite";
import queryPlugin from "@tanstack/eslint-plugin-query";

export default [
  ...config,
  {
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.app.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      "@tanstack/query": queryPlugin,
    },
    rules: {
      ...queryPlugin.configs.recommended.rules,
    },
  },
];
