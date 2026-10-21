# Promise withResolvers

Edition: **ES2024**

## What is this feature?

Separate a promise from the functions that settle it.

## Basic syntax

```js
const {promise,resolve}=Promise.withResolvers(); resolve(7); console.log(await promise);
```

## How it works

- **resolve:** resolve.
- **reject:** reject.
- **shape:** shape.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-resolve.js](01-resolve.js) | Easy | resolve |
| 02 | [02-reject.js](02-reject.js) | Easy | reject |
| 03 | [03-shape.js](03-shape.js) | Easy | shape |
| 04 | [04-first-settlement.js](04-first-settlement.js) | Medium | first settlement |
| 05 | [05-adopt-promise.js](05-adopt-promise.js) | Medium | adopt promise |
| 06 | [06-thenable.js](06-thenable.js) | Medium | thenable |
| 07 | [07-async-callback.js](07-async-callback.js) | Hard | async callback |
| 08 | [08-multiple-consumers.js](08-multiple-consumers.js) | Hard | multiple consumers |
| 09 | [09-subclass.js](09-subclass.js) | Hard | subclass |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | one-time signal |

## Run a program

From the repository root:

```sh
node promise-with-resolvers/01-resolve.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Separate a promise from the functions that settle it.

**What is the smallest example?** See Program 01, which demonstrates resolve.

**Which edge case should I study?** Program 07 demonstrates async callback. async callback.

**How can it be used in a workflow?** Program 10 demonstrates one-time signal.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** first settlement. Expected output: "1".

**What does Program 05 demonstrate?** adopt promise. Expected output: "9".

**What does Program 06 demonstrate?** thenable. Expected output: "5".

**What does Program 08 demonstrate?** multiple consumers. Expected output: "6,4".

**What does Program 09 demonstrate?** subclass. Expected output: "true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
