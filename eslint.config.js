import eslint from "@eslint/js";
import tsParser from "typescript-eslint";
import astro from "eslint-plugin-astro";
import globals from "globals";

export default [
  {
    ignores: ["node_modules/", "dist/", ".astro/", ".vercel/", "coverage/"],
  },
  eslint.configs.recommended,
  ...tsParser.configs.recommended,
  ...astro.configs["flat/recommended"],
  {
    files: ["src/scripts/**/*.js"],
    languageOptions: {
      globals: globals.browser,
    },
  },
];
