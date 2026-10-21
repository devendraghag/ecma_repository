# Array reduceRight

Edition: **ES5**

## What is this feature?

Accumulate from right to left and handle empty or sparse inputs.

## Basic syntax

```js
console.log([1, 2, 3].reduceRight((a, b) => a + b, 0));
```

## How it works

- **sum:** sum.
- **direction:** direction.
- **subtract:** subtract.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-sum.js](01-sum.js) | Easy | sum |
| 02 | [02-direction.js](02-direction.js) | Easy | direction |
| 03 | [03-subtract.js](03-subtract.js) | Easy | subtract |
| 04 | [04-initial.js](04-initial.js) | Medium | initial |
| 05 | [05-empty-initial.js](05-empty-initial.js) | Medium | empty initial |
| 06 | [06-empty-error.js](06-empty-error.js) | Medium | empty error |
| 07 | [07-indexes.js](07-indexes.js) | Hard | indexes |
| 08 | [08-holes.js](08-holes.js) | Hard | holes |
| 09 | [09-groups.js](09-groups.js) | Hard | groups |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | compose |

## Run a program

From the repository root:

```sh
node array-reduce-right/01-sum.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Accumulate from right to left and handle empty or sparse inputs.

**What is the smallest example?** See Program 01, which demonstrates sum.

**Which edge case should I study?** Program 07 demonstrates indexes. indexes.

**How can it be used in a workflow?** Program 10 demonstrates compose.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** initial. Expected output: "13".

**What does Program 05 demonstrate?** empty initial. Expected output: "0".

**What does Program 06 demonstrate?** empty error. Expected output: "TypeError".

**What does Program 08 demonstrate?** holes. Expected output: "2".

**What does Program 09 demonstrate?** groups. Expected output: "[3,4,1,2]".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
