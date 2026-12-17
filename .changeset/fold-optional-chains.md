---
"eslint-plugin-feature-flags": patch
---

`cleanup-feature-flag` folds the code around a flag read through an optional chain:
`if (flags?.isEnabled("x"))` keeps the branch that runs, where it used to become `if (true)`.
