# CLAUDE.md

- One published package: `packages/eslint-plugin-feature-flags`. Its rules read flags through
  `src/flags.ts`; keep ESLint and AST code out of it.
- `pnpm verify` must pass before a pull request; no CI runs it.
- When the plugin README or its `package.json` `description`/`keywords` changes, follow
  [Findability rules](docs/contributing/reference.md#findability-rules) and add a patch changeset:
  npm only shows them after a release.
- A change users see updates `docs/eslint-plugin-feature-flags/`; examples the docs show live in the
  package's `examples/`, run by `src/examples.test.ts`.

## Releasing

Versions come from changesets (`changesetsVersioning()` in `shiplane.config.ts`). Every PR that
should release carries one, made with `pnpm changeset` or
`pnpm changeset add --patch|--minor|--major eslint-plugin-feature-flags -m "<what changed>"`, its
bump matching the PR title (`feat` → minor, `fix` → patch, `!` → major, minor below 1.0). No
changeset, no release; a PR that releases nothing needs none. See
[Changeset rules](docs/contributing/reference.md#changeset-rules).
