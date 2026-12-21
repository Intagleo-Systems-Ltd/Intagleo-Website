// ESLint 9 flat config. It's equivalent to the previous .eslintrc.json:
// next/core-web-vitals via FlatCompat, with the same rules turned off.
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
});

const eslintConfig = [
  { ignores: [".next/**", "node_modules/**", "studio/**", "public/**"] },
  ...compat.extends("next/core-web-vitals"),
  {
    // ESLint 9 changed this default to "warn". Keep ESLint 8's behaviour.
    // Otherwise the existing `eslint-disable @next/next/no-img-element`
    // comments (redundant, because that rule is off below) produce ~80 warnings.
    linterOptions: { reportUnusedDisableDirectives: "off" },
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "react/no-unescaped-entities": "off",
      "@next/next/no-img-element": "off",
    },
  },
];

export default eslintConfig;
