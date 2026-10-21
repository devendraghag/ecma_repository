# Array fromAsync

Edition: **ES2026**

## What is this feature?

Collect async iterables, sync iterables, or array-like values into an awaited array.

## Basic syntax

```js
async function* gen(){yield 1;yield 2;} console.log((await Array.fromAsync(gen())).join(","));
```

## How it works

- **async generator:** async generator.
- **promises:** promises.
- **sync iterable:** sync iterable.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-async-generator.js](01-async-generator.js) | Easy | async generator |
| 02 | [02-promises.js](02-promises.js) | Easy | promises |
| 03 | [03-sync-iterable.js](03-sync-iterable.js) | Easy | sync iterable |
| 04 | [04-string.js](04-string.js) | Medium | string |
| 05 | [05-array-like.js](05-array-like.js) | Medium | array like |
| 06 | [06-async-mapper.js](06-async-mapper.js) | Medium | async mapper |
| 07 | [07-mapper-index.js](07-mapper-index.js) | Hard | mapper index |
| 08 | [08-empty.js](08-empty.js) | Hard | empty |
| 09 | [09-source-error.js](09-source-error.js) | Hard | source error |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | paged records |

## Run a program

From the repository root:

```sh
node array-from-async/01-async-generator.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Collect async iterables, sync iterables, or array-like values into an awaited array.

**What is the smallest example?** See Program 01, which demonstrates async generator.

**Which edge case should I study?** Program 07 demonstrates mapper index. mapper index.

**How can it be used in a workflow?** Program 10 demonstrates paged records.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** string. Expected output: "A,B,C".

**What does Program 05 demonstrate?** array like. Expected output: "A,B".

**What does Program 06 demonstrate?** async mapper. Expected output: "2,4".

**What does Program 08 demonstrate?** empty. Expected output: "0".

**What does Program 09 demonstrate?** source error. Expected output: "bad".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
