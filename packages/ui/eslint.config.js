import base from "@digital-asset/eslint-config/vite";
import path from "node:path";

export default [
  ...base,
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        project: "./tsconfig.json",
        tsconfigRootDir: path.resolve("./"),
      },
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
];
