// Loads every export and lints the fixtures: the clean file must pass, the other must fail.
import assert from "node:assert/strict";
import { ESLint } from "eslint";

const configs = ["medusa", "next", "style"];

for (const name of configs) {
  const { default: config } = await import(`@topo-js/eslint-config/${name}`);
  // `style` has no TypeScript parser of its own; it is meant to be combined.
  const overrideConfig =
    name === "style" ? [{ files: ["**/*.ts"] }, ...config] : config;
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig });

  const [good] = await eslint.lintFiles(["test/fixtures/good-file.ts"]);
  const [bad] = await eslint.lintFiles(["test/fixtures/BadFile.ts"]);

  assert.deepEqual(
    good.messages.map((m) => m.message),
    [],
    `${name}: good-file.ts should pass`,
  );

  const rules = bad.messages.map((m) => m.ruleId);

  assert.ok(rules.includes("curly"), `${name}: expected curly, got ${rules}`);
  assert.ok(
    rules.includes("check-file/filename-naming-convention"),
    `${name}: expected kebab-case file names, got ${rules}`,
  );

  // `medusa` and `next` lint TypeScript and must both reject `any`.
  if (name !== "style") {
    const [anyFile] = await eslint.lintFiles(["test/fixtures/explicit-any.ts"]);

    assert.deepEqual(
      anyFile.messages.map((m) => m.ruleId),
      ["@typescript-eslint/no-explicit-any"],
      `${name}: explicit-any.ts should only fail no-explicit-any`,
    );
  }

  console.log(`ok ${name}`);
}
