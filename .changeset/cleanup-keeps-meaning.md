---
"eslint-plugin-feature-flags": patch
---

`cleanup-feature-flag --fix` no longer changes what code does.
`() => isEnabled("x") ? { a: 1 } : {}` became `() => { a: 1 }`, which returns nothing: the object
now keeps its parentheses. In code without semicolons, a kept line that starts with `(` or `[` no
longer joins the line before it.
