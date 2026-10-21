# ArrayBuffer

Edition: **ES2015**

## What is this feature?

Separate raw binary storage from numeric views and inspect sharing and copies.

## Basic syntax

```js
console.log(new ArrayBuffer(8).byteLength);
```

## How it works

- **byte length:** byte length.
- **zero initialized:** zero initialized.
- **shared views:** shared views.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-byte-length.js](01-byte-length.js) | Easy | byte length |
| 02 | [02-zero-initialized.js](02-zero-initialized.js) | Easy | zero initialized |
| 03 | [03-shared-views.js](03-shared-views.js) | Easy | shared views |
| 04 | [04-view-predicate.js](04-view-predicate.js) | Medium | view predicate |
| 05 | [05-slice-copy.js](05-slice-copy.js) | Medium | slice copy |
| 06 | [06-offset-view.js](06-offset-view.js) | Medium | offset view |
| 07 | [07-buffer-identity.js](07-buffer-identity.js) | Hard | buffer identity |
| 08 | [08-alignment-failure.js](08-alignment-failure.js) | Hard | alignment failure |
| 09 | [09-empty.js](09-empty.js) | Hard | empty |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | packet bytes |

## Run a program

From the repository root:

```sh
node array-buffer/01-byte-length.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Separate raw binary storage from numeric views and inspect sharing and copies.

**What is the smallest example?** See Program 01, which demonstrates byte length.

**Which edge case should I study?** Program 07 demonstrates buffer identity. buffer identity.

**How can it be used in a workflow?** Program 10 demonstrates packet bytes.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** view predicate. Expected output: "true false".

**What does Program 05 demonstrate?** slice copy. Expected output: "7".

**What does Program 06 demonstrate?** offset view. Expected output: "1 2".

**What does Program 08 demonstrate?** alignment failure. Expected output: "RangeError".

**What does Program 09 demonstrate?** empty. Expected output: "0".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
