# Array Basics

Edition: **ES1+**

## What is this feature?

Compare mutable stack/queue methods, slices, sorting, and sparse slots.

## Basic syntax

```js
const a = [1]; console.log(a.push(2), a.pop(), a.join(","));
```

## How it works

- **push pop:** push pop.
- **shift unshift:** shift unshift.
- **slice:** slice.

## Important rules

- Run each example independently; its expected output is included in the file.
- Observe the return value, input requirements, scope, and mutation behavior shown in each example.
- The edition describes the main topic. Examples may also use later supporting syntax.

## Program index

| # | File | Difficulty | Concept |
|---|---|---|---|
| 01 | [01-push-pop.js](01-push-pop.js) | Easy | push pop |
| 02 | [02-shift-unshift.js](02-shift-unshift.js) | Easy | shift unshift |
| 03 | [03-slice.js](03-slice.js) | Easy | slice |
| 04 | [04-negative-slice.js](04-negative-slice.js) | Medium | negative slice |
| 05 | [05-splice-removed.js](05-splice-removed.js) | Medium | splice removed |
| 06 | [06-numeric-sort.js](06-numeric-sort.js) | Medium | numeric sort |
| 07 | [07-sparse-slots.js](07-sparse-slots.js) | Hard | sparse slots |
| 08 | [08-truncate.js](08-truncate.js) | Hard | truncate |
| 09 | [09-shallow-slice.js](09-shallow-slice.js) | Hard | shallow slice |
| 10 | [10-real-world-example.js](10-real-world-example.js) | Real-world / Interview | queue |

## Run a program

From the repository root:

```sh
node array-basics/01-push-pop.js
```

## Practice

[practice.js](practice.js) contains fifteen unsolved exercises.

## Interview revision

**What does this feature do?** Compare mutable stack/queue methods, slices, sorting, and sparse slots.

**What is the smallest example?** See Program 01, which demonstrates push pop.

**Which edge case should I study?** Program 07 demonstrates sparse slots. sparse slots.

**How can it be used in a workflow?** Program 10 demonstrates queue.

**How should I verify my understanding?** Predict each output, run the example, then complete the fifteen exercises without copying the sample.

**What does Program 04 demonstrate?** negative slice. Expected output: "3,4".

**What does Program 05 demonstrate?** splice removed. Expected output: "2 1,9,3".

**What does Program 06 demonstrate?** numeric sort. Expected output: "1,2,10".

**What does Program 08 demonstrate?** truncate. Expected output: "1".

**What does Program 09 demonstrate?** shallow slice. Expected output: "9".

## Specification

[ECMA-262 edition archive](https://ecma-international.org/publications-and-standards/standards/ecma-262/)

## Java developer note

Compare the demonstrated behavior rather than assuming a direct Java equivalent. JavaScript has dynamic typing and its own coercion, object, scope, and asynchronous execution rules.
