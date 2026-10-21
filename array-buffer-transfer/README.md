# ArrayBuffer Transfer

Edition: **ES2024**

## What is this feature?

Transfer storage, detach the source, and select fixed or resizable destinations.

## Basic syntax

```js
const b=new ArrayBuffer(2); new Uint8Array(b).set([1,2]); const c=b.transfer(); console.log(new Uint8Array(c).join(","));
```

## How it works

- **transfer bytes:** transfer bytes.
- **source detached:** source detached.
- **new length:** new length.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.
- These programs feature-detect the native API. Unsupported runtimes print a SKIP message; no polyfill is silently substituted.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-transfer-bytes.js](01-transfer-bytes.js) | Easy | transfer bytes |
| 02 | [02-source-detached.js](02-source-detached.js) | Easy | source detached |
| 03 | [03-new-length.js](03-new-length.js) | Easy | new length |
| 04 | [04-zero-extension.js](04-zero-extension.js) | Medium | zero extension |
| 05 | [05-truncate.js](05-truncate.js) | Medium | truncate |
| 06 | [06-old-view.js](06-old-view.js) | Medium | old view |
| 07 | [07-fixed-destination.js](07-fixed-destination.js) | Hard | fixed destination |
| 08 | [08-retain-resizing.js](08-retain-resizing.js) | Hard | retain resizing |
| 09 | [09-second-transfer.js](09-second-transfer.js) | Hard | second transfer |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | ownership handoff |

## Run a program

From the repository root:

```sh
node array-buffer-transfer/01-transfer-bytes.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Transfer storage, detach the source, and select fixed or resizable destinations.

**What is the smallest example?** See Program 01, which demonstrates transfer bytes.

**Which edge case should I study?** Program 07 demonstrates fixed destination. fixed destination.

**How can it be used in a workflow?** Program 10 demonstrates ownership handoff.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** zero extension. Expected output: "7,0,0".

**What does Program 05 demonstrate?** truncate. Expected output: "1".

**What does Program 06 demonstrate?** old view. Expected output: "0".

**What does Program 08 demonstrate?** retain resizing. Expected output: "true 8".

**What does Program 09 demonstrate?** second transfer. Expected output: "TypeError".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
