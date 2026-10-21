# Array copyWithin

Edition: **ES2015**

## What is this feature?

Copy an array range inside the same array without changing length.

## Basic syntax

```js
console.log([1, 2, 3, 4].copyWithin(0, 2).join(","));
```

## How it works

- **copy suffix:** copy suffix.
- **end:** end.
- **overlap:** overlap.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-copy-suffix.js](01-copy-suffix.js) | Easy | copy suffix |
| 02 | [02-end.js](02-end.js) | Easy | end |
| 03 | [03-overlap.js](03-overlap.js) | Easy | overlap |
| 04 | [04-negative-target.js](04-negative-target.js) | Medium | negative target |
| 05 | [05-negative-source.js](05-negative-source.js) | Medium | negative source |
| 06 | [06-same-array.js](06-same-array.js) | Medium | same array |
| 07 | [07-length.js](07-length.js) | Hard | length |
| 08 | [08-empty.js](08-empty.js) | Hard | empty |
| 09 | [09-holes-copied.js](09-holes-copied.js) | Hard | holes copied |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | window update |

## Run a program

From the repository root:

```sh
node array-copy-within/01-copy-suffix.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Copy an array range inside the same array without changing length.

**What is the smallest example?** See Program 01, which demonstrates copy suffix.

**Which edge case should I study?** Program 07 demonstrates length. length.

**How can it be used in a workflow?** Program 10 demonstrates window update.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** negative target. Expected output: "1,2,1,2".

**What does Program 05 demonstrate?** negative source. Expected output: "3,4,3,4".

**What does Program 06 demonstrate?** same array. Expected output: "true".

**What does Program 08 demonstrate?** empty. Expected output: "0".

**What does Program 09 demonstrate?** holes copied. Expected output: "false 3".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
