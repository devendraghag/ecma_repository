# Native Set Operations

Edition: **ES2025**

## What is this feature?

Use native set algebra and relationship predicates rather than manual spread/filter equivalents.

## Basic syntax

```js
console.log([...new Set([1,2]).union(new Set([2,3]))].join(","));
```

## How it works

- **union:** union.
- **intersection:** intersection.
- **difference:** difference.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-union.js](01-union.js) | Easy | union |
| 02 | [02-intersection.js](02-intersection.js) | Easy | intersection |
| 03 | [03-difference.js](03-difference.js) | Easy | difference |
| 04 | [04-symmetric-difference.js](04-symmetric-difference.js) | Medium | symmetric difference |
| 05 | [05-subset.js](05-subset.js) | Medium | subset |
| 06 | [06-superset.js](06-superset.js) | Medium | superset |
| 07 | [07-disjoint.js](07-disjoint.js) | Hard | disjoint |
| 08 | [08-original-unchanged.js](08-original-unchanged.js) | Hard | original unchanged |
| 09 | [09-map-set-like.js](09-map-set-like.js) | Hard | map set-like |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | permission audit |

## Run a program

From the repository root:

```sh
node set-methods/01-union.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Use native set algebra and relationship predicates rather than manual spread/filter equivalents.

**What is the smallest example?** See Program 01, which demonstrates union.

**Which edge case should I study?** Program 07 demonstrates disjoint. disjoint.

**How can it be used in a workflow?** Program 10 demonstrates permission audit.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** symmetric difference. Expected output: "1,3".

**What does Program 05 demonstrate?** subset. Expected output: "true".

**What does Program 06 demonstrate?** superset. Expected output: "true".

**What does Program 08 demonstrate?** original unchanged. Expected output: "1 2 false".

**What does Program 09 demonstrate?** map set-like. Expected output: "2".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
