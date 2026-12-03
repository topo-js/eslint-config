// Type-checks every export through the package name, as a consumer's eslint.config.ts would.
import type { Linter } from "eslint";
import medusa from "@topo-js/eslint-config/medusa";
import next from "@topo-js/eslint-config/next";
import style from "@topo-js/eslint-config/style";

export const configs: Linter.Config[][] = [medusa, next, style];
