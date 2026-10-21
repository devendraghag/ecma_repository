# Math sumPrecise

Edition: **ES2026**

## What is this feature?

Sum iterable numbers while minimizing intermediate floating-point precision loss.

## Basic syntax

```js
console.log(Math.sumPrecise([1,2,3]));
```

## How it works

- **basic:** basic.
- **cancellation:** cancellation.
- **iterable:** iterable.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-basic.js](01-basic.js) | Easy | basic |
| 02 | [02-cancellation.js](02-cancellation.js) | Easy | cancellation |
| 03 | [03-iterable.js](03-iterable.js) | Easy | iterable |
| 04 | [04-empty-negative-zero.js](04-empty-negative-zero.js) | Medium | empty negative zero |
| 05 | [05-positive-zero.js](05-positive-zero.js) | Medium | positive zero |
| 06 | [06-negative-zero.js](06-negative-zero.js) | Medium | negative zero |
| 07 | [07-nan.js](07-nan.js) | Hard | NaN |
| 08 | [08-opposite-infinity.js](08-opposite-infinity.js) | Hard | opposite infinity |
| 09 | [09-nonnumber-rejected.js](09-nonnumber-rejected.js) | Hard | nonnumber rejected |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | financial cancellation |

## Run a program

From the repository root:

```sh
node math-sum-precise/01-basic.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Sum iterable numbers while minimizing intermediate floating-point precision loss.

**What is the smallest example?** See Program 01, which demonstrates basic.

**Which edge case should I study?** Program 07 demonstrates NaN. NaN.

**How can it be used in a workflow?** Program 10 demonstrates financial cancellation.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** empty negative zero. Expected output: "true".

**What does Program 05 demonstrate?** positive zero. Expected output: "true".

**What does Program 06 demonstrate?** negative zero. Expected output: "true".

**What does Program 08 demonstrate?** opposite infinity. Expected output: "true".

**What does Program 09 demonstrate?** nonnumber rejected. Expected output: "TypeError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
