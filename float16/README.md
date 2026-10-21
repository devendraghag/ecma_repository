# Float16 Numeric APIs

Edition: **ES2025**

## What is this feature?

Store half-precision floats and use matching DataView and Math operations.

## Basic syntax

```js
console.log(new Float16Array([1.5])[0]);
```

## How it works

- **create:** create.
- **bytes:** bytes.
- **round:** round.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-create.js](01-create.js) | Easy | create |
| 02 | [02-bytes.js](02-bytes.js) | Easy | bytes |
| 03 | [03-round.js](03-round.js) | Easy | round |
| 04 | [04-precision.js](04-precision.js) | Medium | precision |
| 05 | [05-overflow.js](05-overflow.js) | Medium | overflow |
| 06 | [06-nan.js](06-nan.js) | Medium | NaN |
| 07 | [07-negative-zero.js](07-negative-zero.js) | Hard | negative zero |
| 08 | [08-dataview.js](08-dataview.js) | Hard | DataView |
| 09 | [09-little-endian.js](09-little-endian.js) | Hard | little endian |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | sensor batch |

## Run a program

From the repository root:

```sh
node float16/01-create.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Store half-precision floats and use matching DataView and Math operations.

**What is the smallest example?** See Program 01, which demonstrates create.

**Which edge case should I study?** Program 07 demonstrates negative zero. negative zero.

**How can it be used in a workflow?** Program 10 demonstrates sensor batch.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** precision. Expected output: "false".

**What does Program 05 demonstrate?** overflow. Expected output: "Infinity".

**What does Program 06 demonstrate?** NaN. Expected output: "true".

**What does Program 08 demonstrate?** DataView. Expected output: "1.5".

**What does Program 09 demonstrate?** little endian. Expected output: "0,62".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
