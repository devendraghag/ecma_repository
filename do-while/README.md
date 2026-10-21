# Do While

Edition: **ES3**

## What is this feature?

Run a loop body at least once and update its termination condition.

## Basic syntax

```js
let n = 0; do { console.log(n++); } while (n < 3);
```

## How it works

- **counter:** counter.
- **guaranteed run:** guaranteed run.
- **sum:** sum.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-counter.js](01-counter.js) | Easy | counter |
| 02 | [02-guaranteed-run.js](02-guaranteed-run.js) | Easy | guaranteed run |
| 03 | [03-sum.js](03-sum.js) | Easy | sum |
| 04 | [04-countdown.js](04-countdown.js) | Medium | countdown |
| 05 | [05-break.js](05-break.js) | Medium | break |
| 06 | [06-continue.js](06-continue.js) | Medium | continue |
| 07 | [07-array.js](07-array.js) | Hard | array |
| 08 | [08-while-comparison.js](08-while-comparison.js) | Hard | while comparison |
| 09 | [09-retry.js](09-retry.js) | Hard | retry |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | pages |

## Run a program

From the repository root:

```sh
node do-while/01-counter.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Run a loop body at least once and update its termination condition.

**What is the smallest example?** See Program 01, which demonstrates counter.

**Which edge case should I study?** Program 07 demonstrates array. array.

**How can it be used in a workflow?** Program 10 demonstrates pages.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** countdown. Expected output: "3\n2\n1".

**What does Program 05 demonstrate?** break. Expected output: "2".

**What does Program 06 demonstrate?** continue. Expected output: "2\n4".

**What does Program 08 demonstrate?** while comparison. Expected output: "0 1".

**What does Program 09 demonstrate?** retry. Expected output: "3 true".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
