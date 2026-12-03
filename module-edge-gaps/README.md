# ECMAScript Module Edge Cases

Edition: **ES2015–ES2025**

## What is this feature?

Exercise static side-effect imports, export-star forwarding, module cycles, immutable import bindings, namespace objects, and failed async dependencies.

## Basic syntax

```js
import "./support/side-effect.js"; console.log("entry");
```

## How it works

- **side effect import:** side effect import.
- **export star:** export star.
- **live export binding:** live export binding.

## Important rules

- Run each example independently; its expected output is included in the file.
- These examples cover explicit demonstration gaps; they are not a conformance suite for every specification algorithm.
- Feature-detected examples can print a SKIP message on runtimes that do not implement the API.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-side-effect-import.js](01-side-effect-import.js) | Easy | side effect import |
| 02 | [02-export-star.js](02-export-star.js) | Easy | export star |
| 03 | [03-live-export-binding.js](03-live-export-binding.js) | Easy | live export binding |
| 04 | [04-cyclic-module-functions.js](04-cyclic-module-functions.js) | Medium | cyclic module functions |
| 05 | [05-import-assignment-failure.js](05-import-assignment-failure.js) | Medium | import assignment failure |
| 06 | [06-namespace-is-non-extensible.js](06-namespace-is-non-extensible.js) | Medium | namespace is non extensible |
| 07 | [07-namespace-assignment-failure.js](07-namespace-assignment-failure.js) | Hard | namespace assignment failure |
| 08 | [08-failed-async-dependency.js](08-failed-async-dependency.js) | Hard | failed async dependency |
| 09 | [09-module-namespace-keys.js](09-module-namespace-keys.js) | Hard | module namespace keys |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | static import reuse |

## Run a program

From the repository root:

```sh
node module-edge-gaps/01-side-effect-import.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Specification

[ECMA-262](https://tc39.es/ecma262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript follows ECMAScript runtime semantics.
