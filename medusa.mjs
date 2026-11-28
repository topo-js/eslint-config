import medusa from "@medusajs/eslint-plugin";
import prettierRecommended from "eslint-plugin-prettier/recommended";
import style from "./style.mjs";

// Medusa backend and plugins: Medusa recommended, Prettier, then the house style
// (it must come last because eslint-config-prettier turns `curly` off).
export default [...medusa.configs.recommended, prettierRecommended, ...style];
