# Array fill

Edition: **ES2015**

## What is this feature?

Mutate ranges with a repeated value and understand reference reuse.

## Basic syntax

```js
console.log([1, 2, 3].fill(0).join(","));
```

## How it works

- **all:** all.
- **start:** start.
- **exclusive end:** exclusive end.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-all.js](01-all.js) | Easy | all |
| 02 | [02-start.js](02-start.js) | Easy | start |
| 03 | [03-exclusive-end.js](03-exclusive-end.js) | Easy | exclusive end |
| 04 | [04-negative-start.js](04-negative-start.js) | Medium | negative start |
| 05 | [05-empty-range.js](05-empty-range.js) | Medium | empty range |
| 06 | [06-same-array.js](06-same-array.js) | Medium | same array |
| 07 | [07-empty-array.js](07-empty-array.js) | Hard | empty array |
| 08 | [08-sparse.js](08-sparse.js) | Hard | sparse |
| 09 | [09-shared-reference.js](09-shared-reference.js) | Hard | shared reference |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | independent records |

## Run a program

From the repository root:

```sh
node array-fill/01-all.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Mutate ranges with a repeated value and understand reference reuse.

**What is the smallest example?** See Program 01, which demonstrates all.

**Which edge case should I study?** Program 07 demonstrates empty array. empty array.

**How can it be used in a workflow?** Program 10 demonstrates independent records.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** negative start. Expected output: "1,2,9".

**What does Program 05 demonstrate?** empty range. Expected output: "1,2,3".

**What does Program 06 demonstrate?** same array. Expected output: "true".

**What does Program 08 demonstrate?** sparse. Expected output: "[1,1,1]".

**What does Program 09 demonstrate?** shared reference. Expected output: "9".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
