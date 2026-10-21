# Resizable ArrayBuffer

Edition: **ES2024**

## What is this feature?

Resize backing storage and compare fixed-length with length-tracking views.

## Basic syntax

```js
const b=new ArrayBuffer(4,{maxByteLength:8}); console.log(b.resizable,b.byteLength,b.maxByteLength);
```

## How it works

- **create:** create.
- **grow:** grow.
- **zero new bytes:** zero new bytes.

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
| 03 | [03-zero-new-bytes.js](03-zero-new-bytes.js) | Easy | zero new bytes |
| 04 | [04-shrink.js](04-shrink.js) | Medium | shrink |
| 05 | [05-tracking.js](05-tracking.js) | Medium | tracking |
| 06 | [06-fixed-view.js](06-fixed-view.js) | Medium | fixed view |
| 07 | [07-out-of-bounds-view.js](07-out-of-bounds-view.js) | Hard | out of bounds view |
| 08 | [08-maximum-exceeded.js](08-maximum-exceeded.js) | Hard | maximum exceeded |
| 09 | [09-fixed-buffer.js](09-fixed-buffer.js) | Hard | fixed buffer |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | packet capacity |

## Run a program

From the repository root:

```sh
node resizable-array-buffer/01-create.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Resize backing storage and compare fixed-length with length-tracking views.

**What is the smallest example?** See Program 01, which demonstrates create.

**Which edge case should I study?** Program 07 demonstrates out of bounds view. out of bounds view.

**How can it be used in a workflow?** Program 10 demonstrates packet capacity.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** shrink. Expected output: "2".

**What does Program 05 demonstrate?** tracking. Expected output: "8".

**What does Program 06 demonstrate?** fixed view. Expected output: "2".

**What does Program 08 demonstrate?** maximum exceeded. Expected output: "RangeError".

**What does Program 09 demonstrate?** fixed buffer. Expected output: "false\nTypeError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
