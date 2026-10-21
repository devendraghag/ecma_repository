# Growable SharedArrayBuffer

Edition: **ES2024**

## What is this feature?

Grow shared memory and observe length tracking without allowing shrinkage.

## Basic syntax

```js
const b=new SharedArrayBuffer(4,{maxByteLength:8}); console.log(b.growable,b.maxByteLength);
```

## How it works

- **create:** create.
- **grow:** grow.
- **tracking:** tracking.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-create.js](01-create.js) | Easy | create |
| 02 | [02-grow.js](02-grow.js) | Easy | grow |
| 03 | [03-tracking.js](03-tracking.js) | Easy | tracking |
| 04 | [04-fixed-view.js](04-fixed-view.js) | Medium | fixed view |
| 05 | [05-new-bytes-zero.js](05-new-bytes-zero.js) | Medium | new bytes zero |
| 06 | [06-no-shrink.js](06-no-shrink.js) | Medium | no shrink |
| 07 | [07-maximum.js](07-maximum.js) | Hard | maximum |
| 08 | [08-same-size.js](08-same-size.js) | Hard | same size |
| 09 | [09-fixed-buffer.js](09-fixed-buffer.js) | Hard | fixed buffer |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | atomic expanded counter |

## Run a program

From the repository root:

```sh
node growable-shared-array-buffer/01-create.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Grow shared memory and observe length tracking without allowing shrinkage.

**What is the smallest example?** See Program 01, which demonstrates create.

**Which edge case should I study?** Program 07 demonstrates maximum. maximum.

**How can it be used in a workflow?** Program 10 demonstrates atomic expanded counter.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** fixed view. Expected output: "2".

**What does Program 05 demonstrate?** new bytes zero. Expected output: "1,2,0,0".

**What does Program 06 demonstrate?** no shrink. Expected output: "RangeError".

**What does Program 08 demonstrate?** same size. Expected output: "4".

**What does Program 09 demonstrate?** fixed buffer. Expected output: "false".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
