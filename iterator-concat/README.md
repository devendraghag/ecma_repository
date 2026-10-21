# Iterator concat

Edition: **ES2026**

## What is this feature?

Lazily sequence multiple synchronous iterable sources without creating an intermediate array.

## Basic syntax

```js
console.log(Iterator.concat([1,2],[3]).toArray().join(","));
```

## How it works

- **two arrays:** two arrays.
- **empty source:** empty source.
- **zero sources:** zero sources.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-two-arrays.js](01-two-arrays.js) | Easy | two arrays |
| 02 | [02-empty-source.js](02-empty-source.js) | Easy | empty source |
| 03 | [03-zero-sources.js](03-zero-sources.js) | Easy | zero sources |
| 04 | [04-set-source.js](04-set-source.js) | Medium | set source |
| 05 | [05-generator-source.js](05-generator-source.js) | Medium | generator source |
| 06 | [06-lazy-body.js](06-lazy-body.js) | Medium | lazy body |
| 07 | [07-bounded.js](07-bounded.js) | Hard | bounded |
| 08 | [08-invalid-source.js](08-invalid-source.js) | Hard | invalid source |
| 09 | [09-cleanup.js](09-cleanup.js) | Hard | cleanup |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | merge batches |

## Run a program

From the repository root:

```sh
node iterator-concat/01-two-arrays.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Lazily sequence multiple synchronous iterable sources without creating an intermediate array.

**What is the smallest example?** See Program 01, which demonstrates two arrays.

**Which edge case should I study?** Program 07 demonstrates bounded. bounded.

**How can it be used in a workflow?** Program 10 demonstrates merge batches.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** set source. Expected output: "1,2,3".

**What does Program 05 demonstrate?** generator source. Expected output: "1,2,3".

**What does Program 06 demonstrate?** lazy body. Expected output: "false\n1 true".

**What does Program 08 demonstrate?** invalid source. Expected output: "TypeError".

**What does Program 09 demonstrate?** cleanup. Expected output: "1\nclosed".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
