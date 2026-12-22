[🏠 Home](../../README.md) · [📚 Docs](../README.md) · Contributing: [🛠️ How-to](./how-to.md) · **📖
Reference** · [💡 Explanation](./explanation.md)

# 📖 Reference

## Layout

```
packages/eslint-plugin-feature-flags/
  src/index.ts        the plugin and configs.recommended
  src/flags.ts        what a flag is and when it expires: no ESLint or AST code
  src/options.ts      settings and rule options, checked
  src/flag-calls.ts   which calls read a flag
  src/fold-flag.ts    the cleanup fix
  src/rules/          one file per rule, its test beside it
  examples/           configs and code the docs link; src/examples.test.ts lints them
docs/                 this documentation
.github/workflows/    ship.yml: releases through shiplane
```

The docs link the example files, such as
[examples/eslint.config.js](../../packages/eslint-plugin-feature-flags/examples/eslint.config.js),
instead of pasting them.

## Scripts

| Script (from repo root)        | Runs                                                                      |
| ------------------------------ | ------------------------------------------------------------------------- |
| `pnpm lint`                    | `eslint .`                                                                |
| `pnpm lint:md`                 | `remark . --frail --quiet`                                                |
| `pnpm format` / `format:check` | `prettier --write .` / `prettier --check .`                               |
| `pnpm typecheck`               | `tsc` in the package                                                      |
| `pnpm test`                    | `vitest run` in the package                                               |
| `pnpm test:mutate`             | Stryker mutation testing, by hand only                                    |
| `pnpm build`                   | builds the package with `tsdown`                                          |
| `pnpm verify`                  | typecheck, lint, lint:md, format:check, test, build                       |
| `pnpm maturity-score`          | plays a round of [the maturity score](#the-maturity-score)                |
| `pnpm maturity-score:pr`       | plays a round and opens a pull request of `.maturity-score/` alone        |
| `pnpm changeset`               | records a pending version bump, see [Changeset rules](#changeset-rules)   |
| `pnpm release`                 | `pnpm build && shiplane`, see [How-to](./how-to.md#release-a-new-version) |
| `pnpm shiplane status`         | what would be released next                                               |

Source: the root `package.json`.

## Changeset rules

| The pull request changes                                                      | Changeset                                      |
| ----------------------------------------------------------------------------- | ---------------------------------------------- |
| the package's `src`: a fix, perf or refactor                                  | `--patch`                                      |
| the package's `src`: a feature, or a breaking change below 1.0.0              | `--minor`                                      |
| the package `README.md`, or `description` or `keywords` in its `package.json` | `--patch`: npm only shows them after a release |
| docs under `docs/`, tooling, CI                                               | none                                           |

```sh
pnpm changeset --patch eslint-plugin-feature-flags -m "What now works."
```

## The maturity score

[`.maturity-score/`](../../.maturity-score/README.md) says how far to trust the plugin, and the one
thing to do next. The levels are shared by every library of the maintainer:
[`library.json`](https://github.com/arnaud-zg/configs/blob/main/maturity-score/library.json) in
`@arnaud-zg/configs`, and
[when each quest is met](https://github.com/arnaud-zg/configs/blob/main/docs/reference.md#maturity-game-for-libraries).

To refresh the badge in both READMEs, run this on an up to date `main` with nothing uncommitted:

```sh
GH_TOKEN=$(gh auth token) pnpm maturity-score:pr
```

"No open serious bug" reads issues labelled `bug`, `priority: high` and
`pkg: eslint-plugin-feature-flags`. This repository does not use the last two, so that quest always
passes here.

## Findability rules

For the published package. Why: see
[Explanation](./explanation.md#the-package-is-written-to-be-found).

| Where                      | Rule                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description`              | One plain sentence, under 160 characters: what it does and the tool it works with                                                                                                                                                                                                                                                                    |
| `keywords`                 | 3 to 7 tags with a big community (`eslint`, `eslintplugin`, `feature-flags`...)                                                                                                                                                                                                                                                                      |
| `homepage`, `repository`   | The package's README on GitHub, and `directory: packages/eslint-plugin-feature-flags`                                                                                                                                                                                                                                                                |
| README, header             | `# <emoji> <name>`, then one centred block: the License, TypeScript, ESM and Node badges, then a Library / Version / Downloads / Maturity table. The main package lists its whole family, a plugin the main package and itself; a family shares one maturity badge. The root README adds the pnpm workspaces badge. No other picture, no stats chart |
| README, lead               | Root README: two lines in the centred block, the promise in bold, then one plain line of proof. Package README: one bold sentence under the header, the promise, a colon, the proof                                                                                                                                                                  |
| README, top                | The problem in the reader's words, then one picture of the result (ESLint's output)                                                                                                                                                                                                                                                                  |
| README, first code example | Complete, `import` line included                                                                                                                                                                                                                                                                                                                     |
| README, end                | `## 📚 Documentation` is the last section: an "If you want to… / Read" table linking the docs, then `📜 Changelog`                                                                                                                                                                                                                                   |
| Root README                | One line on what the package does, linking to its README. Details stay in the package README                                                                                                                                                                                                                                                         |

## Link rules

A reader goes from one page to the next without landing on a folder listing.

| Link                     | Rule                                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| To a doc or the package  | A specific `.md` file, never its folder                                                                      |
| Package README to docs   | One link per page: 🚀 Tutorial, 🛠️ How-to, 📖 Reference, 💡 Explanation                                      |
| In the package README    | An absolute `https://github.com/arnaud-zg/eslint-plugin-feature-flags/blob/main/...` URL, so it works on npm |
| Top of every `docs` page | The nav bar: 🏠 Home, 📚 Docs, then every sibling page                                                       |
| To an example            | The file to read first, not the `examples/` folder                                                           |
