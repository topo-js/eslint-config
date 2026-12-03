# AGENTS.md

`@topo-js/eslint-config`: the shared ESLint 9 flat config for TOPO projects and `@topo-js` plugins, published to npm under the MIT licence.

## Commands

| Command    | What                                                                                                                                                                                                                                                                                                                      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm test` | `test/smoke.mjs`: loads `medusa`, `next` and `style` and lints `test/fixtures` (the kebab-case file must pass, `BadFile.ts` must fail `curly` and the file-name rule, `explicit-any.ts` must fail `no-explicit-any` in `medusa` and `next`; then `tsc -p test` type-checks every export through its `.d.mts` declaration) |

## Directory Structure

| Path         | What                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------ |
| `style.mjs`  | house style, shared by every export; must come after `eslint-config-prettier`, which turns `curly` off |
| `medusa.mjs` | Medusa backend and plugins                                                                             |
| `next.mjs`   | Next.js storefront                                                                                     |
| `test/`      | smoke test and fixtures                                                                                |

## Conventions

- A new rule must be autofixable or clearly worth a manual fix; say why in a comment above it.
- A change that makes existing code fail lint is a breaking change: bump the major version.
