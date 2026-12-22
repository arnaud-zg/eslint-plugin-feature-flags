# 🚩 eslint-plugin-feature-flags

<p align="center">
  <img src="./assets/icon.svg" width="128" height="128" alt="eslint-plugin-feature-flags logo" />
</p>

<div align="center">
  <b>Keep feature flags from turning into technical debt.</b>
  <br/>
  ESLint rules catch expired and unknown flags, and an autofix removes a flag once it is settled.
</div>

---

<div align="center">

<!-- Badges -->

<img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT">
<img src="https://img.shields.io/badge/Powered%20by-pnpm%20workspaces-F69220?logo=pnpm&logoColor=white" alt="Powered by pnpm workspaces">
<img src="https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/ESM-Ready-green" alt="ESM Ready">
<img src="https://img.shields.io/badge/node-%3E%3D18.18-339933?logo=node.js&logoColor=white" alt="Node >=18.18">

<table>
<tr><th>Library</th><th>Version</th><th>Downloads</th><th>Maturity</th></tr>
<tr>
<td><a href="./packages/eslint-plugin-feature-flags/README.md"><code>eslint-plugin-feature-flags</code></a></td>
<td><a href="https://www.npmjs.com/package/eslint-plugin-feature-flags"><img src="https://img.shields.io/npm/v/eslint-plugin-feature-flags.svg?label=npm" alt="eslint-plugin-feature-flags npm version"></a></td>
<td><a href="https://npm-stat.com/charts.html?package=eslint-plugin-feature-flags"><img src="https://img.shields.io/npm/dm/eslint-plugin-feature-flags.svg?label=downloads" alt="eslint-plugin-feature-flags npm downloads"></a></td>
<td><a href="https://github.com/arnaud-zg/eslint-plugin-feature-flags/blob/main/.maturity-score/README.md"><img src="https://raw.githubusercontent.com/arnaud-zg/eslint-plugin-feature-flags/main/.maturity-score/eslint-plugin-feature-flags.svg" alt="eslint-plugin-feature-flags maturity"></a></td>
</tr>
</table>

</div>

---

Feature flags ship code safely, then stay in the code long after the decision is made. This plugin
reads your flag list and:

- **reports flags past their expiry date**, so they get removed;
- **reports flags missing from the list**, so a typo never reads `false` in production;
- **removes a settled flag for you**, keeping only the code its final value runs.

👉 Install it and see every rule:
[packages/eslint-plugin-feature-flags](./packages/eslint-plugin-feature-flags/README.md).

## 📚 Documentation

Start at the **[documentation index](./docs/README.md)**: four pages, each for one need.

- 🚀 **[Tutorial](./docs/eslint-plugin-feature-flags/tutorial.md)**: catch an expired flag and a
  typo, then remove the flag.
- 🛠️ **[How-to](./docs/eslint-plugin-feature-flags/how-to.md)**: TypeScript, your own flag function,
  permanent flags.
- 📖 **[Reference](./docs/eslint-plugin-feature-flags/reference.md)**: every setting, rule, option
  and message.
- 💡 **[Explanation](./docs/eslint-plugin-feature-flags/explanation.md)**: why the rules read flags
  the way they do.

## Development

You need Node 22 and pnpm 10.

```sh
pnpm install
pnpm verify   # typecheck, lint, format, test, build
```

The repo holds one published package, `packages/eslint-plugin-feature-flags`. How to propose a
change and how releases work: [CONTRIBUTING.md](./CONTRIBUTING.md).

## Learn more

- [Effective Feature Flag Management](https://arnaudzg.substack.com/p/effective-feature-flag-management),
  the article behind this plugin.

## Acknowledgments

Thanks to [Kevin Marques](https://github.com/marques-kevin) for the idea that sparked this project,
and to everyone who helps make it better.

## License

[MIT](./LICENSE)
