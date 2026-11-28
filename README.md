# @topojs/eslint-config

Shared ESLint flat config (ESLint 9) used by every TOPO project and `@topojs` Medusa plugin: Medusa recommended or Next.js, Prettier, and a house style.

```bash
npm install --save-dev @topojs/eslint-config eslint prettier
```

| Export                         | Use it in               | Contents                                                                   |
| ------------------------------ | ----------------------- | -------------------------------------------------------------------------- |
| `@topojs/eslint-config/medusa` | backend, Medusa plugins | `@medusajs/eslint-plugin` recommended, Prettier, house style               |
| `@topojs/eslint-config/next`   | Next.js storefront      | `eslint-config-next` (core web vitals + TypeScript), Prettier, house style |
| `@topojs/eslint-config/style`  | anything else           | house style only                                                           |

House style (`style.mjs`): `curly`, no invisible characters, blank lines around multiline
statements and type declarations, one import block in order, simpler-form rewrites
(`arrow-body-style`, `prefer-template`, `object-shorthand`...), kebab-case file names and
Next.js/Medusa route-segment folder names. Almost every rule is autofixable: `npm run lint:fix`.

```ts
// eslint.config.ts
import { defineConfig } from "eslint/config";
import medusa from "@topojs/eslint-config/medusa";

export default defineConfig([...medusa]);
```

For a Next.js app, use `@topojs/eslint-config/next` (it needs `next` installed, as any Next.js app has).

## Development

```bash
npm install
npm test   # loads every export and lints test/fixtures
```

## Release

```bash
npm version minor        # or patch / major
git push --follow-tags   # the Release workflow publishes the tag to npm
```

The workflow needs an `NPM_TOKEN` repository secret (an npm automation token with publish rights on `@topojs`).

## License

MIT
