# 🚩 eslint-plugin-feature-flags

<div align="center">

<img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT">
<img src="https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/ESM-Ready-green" alt="ESM Ready">
<img src="https://img.shields.io/badge/node-%3E%3D18.18-339933?logo=node.js&logoColor=white" alt="Node >=18.18">

<table>
<tr><th>Library</th><th>Version</th><th>Downloads</th><th>Maturity</th></tr>
<tr><td><a href="https://github.com/arnaud-zg/eslint-plugin-feature-flags/blob/main/packages/eslint-plugin-feature-flags/README.md"><code>eslint-plugin-feature-flags</code></a></td><td><a href="https://www.npmjs.com/package/eslint-plugin-feature-flags"><img src="https://img.shields.io/npm/v/eslint-plugin-feature-flags.svg?label=npm" alt="eslint-plugin-feature-flags npm version"></a></td><td><a href="https://npm-stat.com/charts.html?package=eslint-plugin-feature-flags"><img src="https://img.shields.io/npm/dm/eslint-plugin-feature-flags.svg?label=downloads" alt="eslint-plugin-feature-flags npm downloads"></a></td><td><a href="https://github.com/arnaud-zg/eslint-plugin-feature-flags/blob/main/.maturity-score/README.md"><img src="https://raw.githubusercontent.com/arnaud-zg/eslint-plugin-feature-flags/main/.maturity-score/eslint-plugin-feature-flags.svg" alt="eslint-plugin-feature-flags maturity"></a></td></tr>
</table>

</div>

**Keep feature flags from turning into technical debt: ESLint catches the expired and unknown ones,
and an autofix removes a flag once it is settled.**

```text
app.js
   5:17  error  Feature flag "new-checkout" expired on 2026-01-31. Remove it    feature-flags/expired-feature-flag
  13:22  error  Feature flag "new-serach" is not declared in the ESLint config  feature-flags/no-undefined-feature-flags

✖ 2 problems (2 errors, 0 warnings)
```

```sh
npm install --save-dev eslint-plugin-feature-flags
```

Needs ESLint 9 or 10 and a flat config (`eslint.config.js`).

## Quick start

Declare your flags once, in `settings`, and turn on the recommended rules:

```js
// eslint.config.js
import featureFlags from "eslint-plugin-feature-flags";

export default [
  featureFlags.configs.recommended,
  {
    settings: {
      "feature-flags": {
        featureFlags: {
          "new-checkout": { expires: "2026-12-31", description: "Checkout redesign" },
          "kill-switch-payments": { description: "Permanent: no expires" },
        },
        // The functions your code reads a flag with.
        identifiers: ["isEnabled"],
      },
    },
  },
];
```

```js
if (isEnabled("new-checkout")) {
  // ❌ after 2026-12-31: Feature flag "new-checkout" expired on 2026-12-31. Remove it.
}

if (isEnabled("new-chekout")) {
  // ❌ Feature flag "new-chekout" is not declared in the ESLint config.
}
```

## Settings

| Key            | Type                                     | Default              |
| -------------- | ---------------------------------------- | -------------------- |
| `featureFlags` | `{ [name]: { expires?, description? } }` | `{}`                 |
| `identifiers`  | `string[]`                               | `["getFeatureFlag"]` |

- `expires` is the last day the flag may live, as `YYYY-MM-DD`. The flag is reported from the next
  day, in local time. Leave it out for a permanent flag.
- A flag is read by a call to one of `identifiers` with a string: `isEnabled("x")`,
  `flags.isEnabled("x")` or ``isEnabled(`x`)``.
- Every rule also takes `featureFlags` and `identifiers` as its own options, which win over the
  settings.

## Rules

`configs.recommended` turns on the first two as errors.

| Rule                         | Reports                                     | Fix |
| ---------------------------- | ------------------------------------------- | --- |
| `expired-feature-flag`       | every mention of a flag past `expires`      |     |
| `no-undefined-feature-flags` | a flag read that `featureFlags` lacks       |     |
| `cleanup-feature-flag`       | a read of a flag listed in `flagsToCleanup` | ✅  |

### expired-feature-flag

Reports each mention of an expired flag: a string such as `isEnabled("x")` or `track("x")`, an
object key, or a property read such as `flags.x`. Removing every mention removes the flag.

### no-undefined-feature-flags

Reports a call to one of `identifiers` whose flag is not in `featureFlags`. A name only known at
runtime, such as `isEnabled(name)`, is not checked.

### cleanup-feature-flag

Once a flag is settled, say which way, and run `eslint --fix`:

```js
{
  rules: {
    "feature-flags/cleanup-feature-flag": [
      "warn",
      {
        flagsToCleanup: {
          "new-checkout": "preserve-enabled-path", // shipped: the flag reads true
          "old-search": "preserve-disabled-path", // dropped: the flag reads false
        },
      },
    ],
  },
}
```

The flag's reads become `true` or `false`, and the code around them keeps only what that value runs:

| Before                                       | `preserve-enabled-path` | `preserve-disabled-path` |
| -------------------------------------------- | ----------------------- | ------------------------ |
| `if (isEnabled("x")) { a(); } else { b(); }` | `a();`                  | `b();`                   |
| `if (isEnabled("x")) { a(); }`               | `a();`                  | removed                  |
| `isEnabled("x") ? a : b`                     | `a`                     | `b`                      |
| `isEnabled("x") && a()` as a statement       | `a()`                   | removed                  |
| `const show = isEnabled("x") && canSee()`    | `canSee()`              | `false`                  |
| `const theme = isEnabled("x") \|\| "light"`  | `true`                  | `"light"`                |
| `!isEnabled("x")`, `track(isEnabled("x"))`   | `false`, `track(true)`  | `true`, `track(false)`   |

A kept block joins the code around it with its comments, unless it declares `let`, `const`, `class`
or `function`: then its braces stay. `remove-entirely` is another name for `preserve-disabled-path`.

Then delete the flag from `featureFlags` and from your flag provider.

## 📚 Documentation

| If you want to…                  | Read                                                                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| learn by doing, from scratch     | 🚀 [Tutorial](https://github.com/arnaud-zg/eslint-plugin-feature-flags/blob/main/docs/eslint-plugin-feature-flags/tutorial.md)       |
| get a specific task done         | 🛠️ [How-to guides](https://github.com/arnaud-zg/eslint-plugin-feature-flags/blob/main/docs/eslint-plugin-feature-flags/how-to.md)    |
| look up a command, field or rule | 📖 [Reference](https://github.com/arnaud-zg/eslint-plugin-feature-flags/blob/main/docs/eslint-plugin-feature-flags/reference.md)     |
| understand why it works this way | 💡 [Explanation](https://github.com/arnaud-zg/eslint-plugin-feature-flags/blob/main/docs/eslint-plugin-feature-flags/explanation.md) |
| see what changed in each release | 📜 [Changelog](https://github.com/arnaud-zg/eslint-plugin-feature-flags/blob/main/packages/eslint-plugin-feature-flags/CHANGELOG.md) |
