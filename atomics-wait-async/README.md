# Atomics waitAsync

Edition: **ES2024**

## What is this feature?

Wait without blocking, distinguishing immediate outcomes from promise-backed waits.

## Basic syntax

```js
const a=new Int32Array(new SharedArrayBuffer(4)); const r=Atomics.waitAsync(a,0,1); console.log(r.async,r.value);
```

## How it works

- **not equal:** not equal.
- **zero timeout:** zero timeout.
- **not equal priority:** not equal priority.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-not-equal.js](01-not-equal.js) | Easy | not equal |
| 02 | [02-zero-timeout.js](02-zero-timeout.js) | Easy | zero timeout |
| 03 | [03-not-equal-priority.js](03-not-equal-priority.js) | Easy | not equal priority |
| 04 | [04-promise-wait.js](04-promise-wait.js) | Medium | promise wait |
| 05 | [05-notify-count.js](05-notify-count.js) | Medium | notify count |
| 06 | [06-store-notify.js](06-store-notify.js) | Medium | store notify |
| 07 | [07-index-bounds.js](07-index-bounds.js) | Hard | index bounds |
| 08 | [08-wrong-view.js](08-wrong-view.js) | Hard | wrong view |
| 09 | [09-bigint-view.js](09-bigint-view.js) | Hard | bigint view |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | signal workflow |

## Run a program

From the repository root:

```sh
node atomics-wait-async/01-not-equal.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Wait without blocking, distinguishing immediate outcomes from promise-backed waits.

**What is the smallest example?** See Program 01, which demonstrates not equal.

**Which edge case should I study?** Program 07 demonstrates index bounds. index bounds.

**How can it be used in a workflow?** Program 10 demonstrates signal workflow.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** promise wait. Expected output: "true true\nok".

**What does Program 05 demonstrate?** notify count. Expected output: "1\nok".

**What does Program 06 demonstrate?** store notify. Expected output: "ok 7".

**What does Program 08 demonstrate?** wrong view. Expected output: "TypeError".

**What does Program 09 demonstrate?** bigint view. Expected output: "not-equal".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
