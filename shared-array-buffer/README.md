# SharedArrayBuffer

Edition: **ES2017**

## What is this feature?

Share backing storage between views; cross-agent communication additionally requires host workers.

## Basic syntax

```js
console.log(new SharedArrayBuffer(8).byteLength);
```

## How it works

- **allocation:** allocation.
- **zeroes:** zeroes.
- **shared views:** shared views.

## Important rules

- Views in these deterministic examples share backing bytes within one agent. Real parallel agents are created by host APIs such as workers.
- Use Atomics for shared coordination. Browser access may require cross-origin isolation.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-allocation.js](01-allocation.js) | Easy | allocation |
| 02 | [02-zeroes.js](02-zeroes.js) | Easy | zeroes |
| 03 | [03-shared-views.js](03-shared-views.js) | Easy | shared views |
| 04 | [04-identity.js](04-identity.js) | Medium | identity |
| 05 | [05-copy-slice.js](05-copy-slice.js) | Medium | copy slice |
| 06 | [06-typed-view.js](06-typed-view.js) | Medium | typed view |
| 07 | [07-distinct-from-arraybuffer.js](07-distinct-from-arraybuffer.js) | Hard | distinct from ArrayBuffer |
| 08 | [08-dataview.js](08-dataview.js) | Hard | DataView |
| 09 | [09-atomic-store-load.js](09-atomic-store-load.js) | Hard | atomic store load |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | shared counter |

## Run a program

From the repository root:

```sh
node shared-array-buffer/01-allocation.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Share backing storage between views; cross-agent communication additionally requires host workers.

**What is the smallest example?** See Program 01, which demonstrates allocation.

**Which edge case should I study?** Program 07 demonstrates distinct from ArrayBuffer. distinct from ArrayBuffer.

**How can it be used in a workflow?** Program 10 demonstrates shared counter.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** identity. Expected output: "true".

**What does Program 05 demonstrate?** copy slice. Expected output: "7".

**What does Program 06 demonstrate?** typed view. Expected output: "true".

**What does Program 08 demonstrate?** DataView. Expected output: "500".

**What does Program 09 demonstrate?** atomic store load. Expected output: "42".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
