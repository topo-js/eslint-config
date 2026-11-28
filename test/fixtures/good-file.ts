import { readFileSync } from "fs";

// Plain JavaScript syntax, so `style` (which has no TypeScript parser) can read it too.
export const readText = (path) => readFileSync(path, "utf8");
