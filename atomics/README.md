# Atomics

Edition: **ES2017**

## What is this feature?

Perform atomic integer operations on shared memory and use nonblocking timeout checks.

## Basic syntax

```js
const a = new Int32Array(new SharedArrayBuffer(4)); console.log(Atomics.store(a, 0, 7), Atomics.load(a, 0));
```

## How it works

- **store load:** store load.
- **add old value:** add old value.
- **subtract:** subtract.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-store-load.js](01-store-load.js) | Easy | store load |
| 02 | [02-add-old-value.js](02-add-old-value.js) | Easy | add old value |
| 03 | [03-subtract.js](03-subtract.js) | Easy | subtract |
| 04 | [04-exchange.js](04-exchange.js) | Medium | exchange |
| 05 | [05-compare-exchange.js](05-compare-exchange.js) | Medium | compare exchange |
| 06 | [06-failed-compare.js](06-failed-compare.js) | Medium | failed compare |
| 07 | [07-bitwise.js](07-bitwise.js) | Hard | bitwise |
| 08 | [08-wait-not-equal.js](08-wait-not-equal.js) | Hard | wait not equal |
| 09 | [09-wait-timeout.js](09-wait-timeout.js) | Hard | wait timeout |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | notify and lockfree predicate |

## Run a program

From the repository root:

```sh
node atomics/01-store-load.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Perform atomic integer operations on shared memory and use nonblocking timeout checks.

**What is the smallest example?** See Program 01, which demonstrates store load.

**Which edge case should I study?** Program 07 demonstrates bitwise. bitwise.

**How can it be used in a workflow?** Program 10 demonstrates notify and lockfree predicate.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** exchange. Expected output: "0 9".

**What does Program 05 demonstrate?** compare exchange. Expected output: "0 7".

**What does Program 06 demonstrate?** failed compare. Expected output: "1 1".

**What does Program 08 demonstrate?** wait not equal. Expected output: "not-equal".

**What does Program 09 demonstrate?** wait timeout. Expected output: "timed-out".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
