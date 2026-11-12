# Legacy ECMAScript Compatibility Features

Edition: **ES1–Annex B**

## What is this feature?

Keep non-recommended legacy APIs identifiable and explain their compatibility-only status with isolated examples.

## Basic syntax

```js
console.log(escape("a b"));
```

## How it works

- **legacy escape:** legacy escape.
- **legacy unescape:** legacy unescape.
- **legacy substring:** legacy substring.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-legacy-escape.js](01-legacy-escape.js) | Easy | legacy escape |
| 02 | [02-legacy-unescape.js](02-legacy-unescape.js) | Easy | legacy unescape |
| 03 | [03-legacy-substring.js](03-legacy-substring.js) | Easy | legacy substring |
| 04 | [04-legacy-trim-and-html-wrappers.js](04-legacy-trim-and-html-wrappers.js) | Medium | legacy trim and HTML wrappers |
| 05 | [05-legacy-date-year-methods.js](05-legacy-date-year-methods.js) | Medium | legacy date year methods |
| 06 | [06-legacy-date-gmt-alias.js](06-legacy-date-gmt-alias.js) | Medium | legacy date GMT alias |
| 07 | [07-legacy-regexp-compile.js](07-legacy-regexp-compile.js) | Hard | legacy regexp compile |
| 08 | [08-legacy-proto-accessor.js](08-legacy-proto-accessor.js) | Hard | legacy proto accessor |
| 09 | [09-legacy-octal-escape.js](09-legacy-octal-escape.js) | Hard | legacy octal escape |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | Annex B block function |

## Run a program

From the repository root:

```sh
node legacy-compatibility-gaps/01-legacy-escape.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
