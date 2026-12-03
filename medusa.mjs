import medusa from "@medusajs/eslint-plugin";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import tseslint from "typescript-eslint";
import style from "./style.mjs";

// Medusa backend and plugins: Medusa recommended, TypeScript recommended, Prettier, then the house style
// (it must come last because eslint-config-prettier turns `curly` off).
export default [
  ...medusa.configs.recommended,
  // Same TypeScript rules as the Next.js export, so backend and storefront agree (no `any`, no unused vars).
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
    },
  },
  prettierRecommended,
  ...style,
];
